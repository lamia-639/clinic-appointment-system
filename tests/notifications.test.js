const { createDb } = require('../src/db');
const PatientService = require('../src/patients');
const DoctorService = require('../src/doctors');
const AppointmentService = require('../src/appointments');
const { Notifier, SmsGatewayAdapter } = require('../src/notifications');

describe('Notifier (Observer)', () => {
  test('tells every subscriber about an event', () => {
    const notifier = new Notifier();
    const a = { update: jest.fn() };
    const b = { update: jest.fn() };
    notifier.subscribe(a);
    notifier.subscribe(b);
    notifier.notify('booked', { id: 1 });
    expect(a.update).toHaveBeenCalledWith('booked', { id: 1 });
    expect(b.update).toHaveBeenCalledWith('booked', { id: 1 });
  });

  test('an unsubscribed observer is not told', () => {
    const notifier = new Notifier();
    const a = { update: jest.fn() };
    notifier.subscribe(a);
    notifier.unsubscribe(a);
    notifier.notify('booked', { id: 1 });
    expect(a.update).not.toHaveBeenCalled();
  });

  test('notify with no subscribers does not fail', () => {
    expect(() => new Notifier().notify('booked', { id: 1 })).not.toThrow();
  });
});

describe('SmsGatewayAdapter (Adapter)', () => {
  let db;
  let gateway;
  let adapter;

  beforeEach(() => {
    db = createDb(':memory:');
    gateway = { sendText: jest.fn() };
    adapter = new SmsGatewayAdapter(gateway, db);
  });

  test('sends an SMS to the patient phone', () => {
    const patient = new PatientService(db).add({ name: 'Rina', phone: '01700000000', age: 30 });
    adapter.update('booked', { id: 5, patient_id: patient.id, time: '2026-12-01 10:00' });
    expect(gateway.sendText).toHaveBeenCalledTimes(1);
    expect(gateway.sendText).toHaveBeenCalledWith(
      '01700000000',
      'Your appointment #5 at 2026-12-01 10:00 was booked.'
    );
  });

  test('sends nothing when the patient has no phone', () => {
    const patient = new PatientService(db).add({ name: 'Karim', age: 40 });
    adapter.update('booked', { id: 6, patient_id: patient.id, time: '2026-12-01 10:00' });
    expect(gateway.sendText).not.toHaveBeenCalled();
  });
});

test('booking an appointment sends an SMS through the whole chain', () => {
  const db = createDb(':memory:');
  const gateway = { sendText: jest.fn() };
  const notifier = new Notifier();
  notifier.subscribe(new SmsGatewayAdapter(gateway, db));
  const patient = new PatientService(db).add({ name: 'Rina', phone: '01700000000', age: 30 });
  const doctor = new DoctorService(db).add({ name: 'Dr. Hasan', speciality: 'Cardiology', fee: 800 });
  new AppointmentService(db, notifier).book({
    patientId: patient.id,
    doctorId: doctor.id,
    time: '2026-12-01 10:00',
  });
  expect(gateway.sendText).toHaveBeenCalledTimes(1);
});