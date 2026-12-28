import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

const assertRejectedWithoutSaving = async (payload) => {
  const before = await app.listBookings();
  const response = await app.book(payload);
  assert.equal(response.status, 400);
  assert.deepEqual(await app.listBookings(), before);
};

test('đặt một lịch với tiêu đề rỗng bị từ chối và không lưu lịch nào', async () => {
  await assertRejectedWithoutSaving({date: '2099-07-01', title: ''});
});

test('đặt một lịch với tiêu đề chỉ gồm khoảng trắng bị từ chối và không lưu lịch nào', async () => {
  await assertRejectedWithoutSaving({date: '2099-07-02', title: '   '});
});

test('đặt lặp hằng tuần với tiêu đề rỗng bị từ chối và không lưu lịch nào', async () => {
  await assertRejectedWithoutSaving({date: '2099-07-06', title: '', repeatWeekly: true, weeks: 3});
});

test('đặt lặp hằng tuần với tiêu đề chỉ gồm khoảng trắng bị từ chối và không lưu lịch nào', async () => {
  await assertRejectedWithoutSaving({date: '2099-07-08', title: ' \t  ', repeatWeekly: true, weeks: 3});
});

test('tiêu đề toàn khoảng trắng bị từ chối 400 trước khi kiểm tra trùng lịch', async () => {
  assert.equal((await app.book({date: '2099-07-20', title: 'Lịch chặn'})).status, 201);
  await assertRejectedWithoutSaving({date: '2099-07-13', title: '   ', repeatWeekly: true, weeks: 3});
});
