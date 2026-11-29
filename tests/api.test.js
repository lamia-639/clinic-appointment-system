const request = require('supertest');
const { createDb } = require('../src/db');
const { createApp } = require('../src/app');

let app;
let notifier;

beforeEach(() => {
  notifier = { notify: jest.fn() };
  app = createApp({ db: createDb(':memory:'), notifier });
});

async function seed() {
  const p = await request(app).post('/api/patients').send({ name: 'Rina', phone: '01700000000', age: 30 });
  const d = await request(app).post('/api/doctors').send({ name: 'Dr. Hasan', speciality: 'Cardiology', fee: 1000 });
  return { patientId: p.body.id, doctorId: d.body.id };
}

test('POST /api/patients creates a patient', async () => {
  const res = await request(app).post('/api/patients').send({ name: 'Rina', phone: '017', age: 30 });
  expect(res.status).toBe(201);
  expect(res.body.id).toBe(1);
});

test('POST /api/patients with a blank name returns 400', async () => {
  const res = await request(app).post('/api/patients').send({ name: '', age: 30 });
  expect(res.status).toBe(400);
  expect(res.body.error).toBe('Name is required');
});

test('GET /api/patients lists patients', async () => {
  await request(app).post('/api/patients').send({ name: 'Rina', age: 30 });
  const res = await request(app).get('/api/patients');
  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(1);
});

test('POST /api/doctors creates a doctor and GET lists it', async () => {
  const created = await request(app).post('/api/doctors').send({ name: 'Dr. Hasan', speciality: 'ENT', fee: 500 });
  expect(created.status).toBe(201);
  const list = await request(app).get('/api/doctors');
  expect(list.body).toHaveLength(1);
});

test('POST /api/appointments books and notifies', async () => {
  const ids = await seed();
  const res = await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  expect(res.status).toBe(201);
  expect(notifier.notify).toHaveBeenCalledWith('booked', expect.objectContaining({ id: 1 }));
});

test('double booking returns 400', async () => {
  const ids = await seed();
  await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  const res = await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  expect(res.status).toBe(400);
  expect(res.body.error).toMatch('already booked');
});

test('DELETE /api/appointments/:id cancels', async () => {
  const ids = await seed();
  await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  const res = await request(app).delete('/api/appointments/1');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('cancelled');
});

test('DELETE an unknown appointment returns 404', async () => {
  const res = await request(app).delete('/api/appointments/99');
  expect(res.status).toBe(404);
});

test('GET bill applies the senior discount', async () => {
  const ids = await seed();
  await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  const res = await request(app).get('/api/appointments/1/bill?discount=senior');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ fee: 1000, discount: 'senior', total: 800 });
});

test('GET bill with no discount charges the full fee', async () => {
  const ids = await seed();
  await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  const res = await request(app).get('/api/appointments/1/bill');
  expect(res.body.total).toBe(1000);
});

test('GET bill with an unknown discount returns 400', async () => {
  const ids = await seed();
  await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  const res = await request(app).get('/api/appointments/1/bill?discount=vip');
  expect(res.status).toBe(400);
});

test('GET bill for an unknown appointment returns 404', async () => {
  const res = await request(app).get('/api/appointments/99/bill');
  expect(res.status).toBe(404);
});
test('GET bill for a cancelled appointment returns 400', async () => {
  const ids = await seed();
  await request(app).post('/api/appointments').send({ ...ids, time: '2026-12-01 10:00' });
  await request(app).delete('/api/appointments/1');
  const res = await request(app).get('/api/appointments/1/bill');
  expect(res.status).toBe(400);
  expect(res.body.error).toBe('Appointment is cancelled');
});
test('GET /api-docs/ serves the Swagger page', async () => {
  const res = await request(app).get('/api-docs/');
  expect(res.status).toBe(200);
  expect(res.text).toContain('swagger');
});