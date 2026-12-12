import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import { User } from '../src/models/User.js';
import { Task } from '../src/models/Task.js';

let server;
let baseUrl;
let usingTestDb = false;

/**
 * Uses MONGO_URI_TEST or local MongoDB test database (taskflow_test)
 * so production/dev data is untouched.
 */
test.before(async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_jwt_secret_key_for_integration_tests';
  const testUri = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/taskflow_test';

  await mongoose.connect(testUri);
  usingTestDb = true;
  await User.deleteMany({});
  await Task.deleteMany({});

  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}/api`;
      resolve();
    });
  });
});

test.after(async () => {
  if (usingTestDb) {
    await User.deleteMany({});
    await Task.deleteMany({});
  }
  await mongoose.disconnect();
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

async function api(path, { method = 'GET', token, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  return { status: res.status, data };
}

test('Health check responds with ok', async () => {
  const { status, data } = await api('/health');
  assert.equal(status, 200);
  assert.equal(data.success, true);
  assert.equal(data.status, 'ok');
});

test('Full Auth, Task CRUD, Isolation, Filtering, Search, and Stats flow', async () => {
  // 1. Unauthenticated access rejected
  const unauth = await api('/tasks');
  assert.equal(unauth.status, 401);

  // 2. Register User A
  const regA = await api('/auth/register', {
    method: 'POST',
    body: { name: 'Alice Tester', email: 'alice@example.com', password: 'password123' },
  });
  assert.equal(regA.status, 201);
  assert.ok(regA.data.data.token);
  assert.equal(regA.data.data.user.email, 'alice@example.com');
  assert.equal(regA.data.data.user.password, undefined);
  const tokenA = regA.data.data.token;

  // 3. Duplicate registration rejected
  const dupReg = await api('/auth/register', {
    method: 'POST',
    body: { name: 'Alice Two', email: 'alice@example.com', password: 'password123' },
  });
  assert.equal(dupReg.status, 409);

  // 4. Wrong password rejected
  const badLogin = await api('/auth/login', {
    method: 'POST',
    body: { email: 'alice@example.com', password: 'wrongpassword' },
  });
  assert.equal(badLogin.status, 401);

  // 5. Valid login succeeds
  const loginA = await api('/auth/login', {
    method: 'POST',
    body: { email: 'alice@example.com', password: 'password123' },
  });
  assert.equal(loginA.status, 200);
  assert.ok(loginA.data.data.token);

  // 6. Create tasks across Today, Upcoming, Overdue, Priorities, Categories
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 2);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(yesterday.getDate()).padStart(2, '0')}`;

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 3);
  const tomorrowStr = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(tomorrow.getDate()).padStart(2, '0')}`;

  const t1 = await api('/tasks', {
    method: 'POST',
    token: tokenA,
    body: {
      title: 'Ship API Integration',
      description: 'Verify MongoDB queries and JWT protection',
      priority: 'high',
      category: 'Engineering',
      dueDate: todayStr,
    },
  });
  assert.equal(t1.status, 201);

  const t2 = await api('/tasks', {
    method: 'POST',
    token: tokenA,
    body: {
      title: 'Overdue Tax Filing',
      priority: 'medium',
      category: 'Finance',
      dueDate: yesterdayStr,
    },
  });
  assert.equal(t2.status, 201);

  const t3 = await api('/tasks', {
    method: 'POST',
    token: tokenA,
    body: {
      title: 'Prepare Sprint Demo',
      priority: 'low',
      category: 'Work',
      dueDate: tomorrowStr,
    },
  });
  assert.equal(t3.status, 201);

  // 7. Search & Filter
  const searchRes = await api('/tasks?search=MongoDB', { token: tokenA });
  assert.equal(searchRes.status, 200);
  assert.equal(searchRes.data.data.tasks.length, 1);
  assert.equal(searchRes.data.data.tasks[0].title, 'Ship API Integration');

  const highRes = await api('/tasks?priority=high', { token: tokenA });
  assert.equal(highRes.data.data.tasks.length, 1);

  const todayView = await api('/tasks?view=today', { token: tokenA });
  assert.equal(todayView.data.data.tasks.length, 1);

  const upcomingView = await api('/tasks?view=upcoming', { token: tokenA });
  assert.equal(upcomingView.data.data.tasks.length, 1);

  // 8. Toggle task completion & update task
  const taskId1 = t1.data.data._id;
  const toggled = await api(`/tasks/${taskId1}/toggle`, { method: 'PATCH', token: tokenA });
  assert.equal(toggled.status, 200);
  assert.equal(toggled.data.data.completed, true);

  const updated = await api(`/tasks/${taskId1}`, {
    method: 'PATCH',
    token: tokenA,
    body: { title: 'Shipped API Integration', category: 'Work' },
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.data.title, 'Shipped API Integration');

  // 9. Stats reflect accurate counts
  const statsRes = await api('/tasks/stats', { token: tokenA });
  assert.equal(statsRes.status, 200);
  assert.equal(statsRes.data.data.total, 3);
  assert.equal(statsRes.data.data.completed, 1);
  assert.equal(statsRes.data.data.pending, 2);
  assert.equal(statsRes.data.data.overdue, 1);
  assert.equal(statsRes.data.data.today, 1);
  assert.equal(statsRes.data.data.upcoming, 1);
  assert.equal(statsRes.data.data.completionRate, 33);

  // 10. User B cannot access or mutate User A's tasks
  const regB = await api('/auth/register', {
    method: 'POST',
    body: { name: 'Bob Isolation', email: 'bob@example.com', password: 'password123' },
  });
  const tokenB = regB.data.data.token;

  const listB = await api('/tasks', { token: tokenB });
  assert.equal(listB.data.data.tasks.length, 0);

  const stealUpdate = await api(`/tasks/${taskId1}`, {
    method: 'PATCH',
    token: tokenB,
    body: { title: 'Hacked' },
  });
  assert.equal(stealUpdate.status, 404);

  const stealDelete = await api(`/tasks/${taskId1}`, {
    method: 'DELETE',
    token: tokenB,
  });
  assert.equal(stealDelete.status, 404);

  // 11. User A deletes task
  const delA = await api(`/tasks/${taskId1}`, { method: 'DELETE', token: tokenA });
  assert.equal(delA.status, 200);

  // 12. Profile & Password update
  const prof = await api('/auth/me', {
    method: 'PATCH',
    token: tokenA,
    body: { name: 'Alice Updated' },
  });
  assert.equal(prof.status, 200);
  assert.equal(prof.data.data.name, 'Alice Updated');

  const pwChange = await api('/auth/password', {
    method: 'PATCH',
    token: tokenA,
    body: { currentPassword: 'password123', newPassword: 'newpassword456' },
  });
  assert.equal(pwChange.status, 200);

  const relogin = await api('/auth/login', {
    method: 'POST',
    body: { email: 'alice@example.com', password: 'newpassword456' },
  });
  assert.equal(relogin.status, 200);
});
