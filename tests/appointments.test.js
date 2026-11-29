const { createDb } = require('../src/db');
const PatientService = require('../src/patients');
const DoctorService = require('../src/doctors');
const AppointmentService = require('../src/appointments');

let service;
let notifier;
let patient;
let doctor;

beforeEach(() => {
  const db = createDb(':memory:');
  patient = new PatientService(db).add({ name: 'Rina', phone: '01700000000', age: 30 });
  doctor = new DoctorService(db).add({ name: 'Dr. Hasan', speciality: 'Cardiology', fee: 800 });
  notifier = { notify: jest.fn() };
  service = new AppointmentService(db, notifier);
});

test('books an appointment', () => {
  const a = service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' });
  expect(a.id).toBe(1);
  expect(a.status).toBe('booked');
});

test('sends a notification when booked', () => {
  const a = service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' });
  expect(notifier.notify).toHaveBeenCalledTimes(1);
  expect(notifier.notify).toHaveBeenCalledWith('booked', a);
});

test('rejects double booking of the same doctor and time', () => {
  service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' });
  expect(() =>
    service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' })
  ).toThrow('already booked');
  expect(notifier.notify).toHaveBeenCalledTimes(1);
});

test('allows the same doctor at a different time', () => {
  service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' });
  service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 11:00' });
  expect(service.getAll()).toHaveLength(2);
});

test('rejects an unknown patient', () => {
  expect(() => service.book({ patientId: 99, doctorId: doctor.id, time: '2026-12-01 10:00' })).toThrow('Patient not found');
});

test('rejects an unknown doctor', () => {
  expect(() => service.book({ patientId: patient.id, doctorId: 99, time: '2026-12-01 10:00' })).toThrow('Doctor not found');
});

test('rejects an empty time', () => {
  expect(() => service.book({ patientId: patient.id, doctorId: doctor.id, time: '' })).toThrow('Time is required');
});

test('cancelling frees the time slot and notifies', () => {
  const a = service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' });
  const cancelled = service.cancel(a.id);
  expect(cancelled.status).toBe('cancelled');
  expect(notifier.notify).toHaveBeenLastCalledWith('cancelled', cancelled);
  expect(() =>
    service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' })
  ).not.toThrow();
});

test('cancelling an unknown appointment fails', () => {
  expect(() => service.cancel(99)).toThrow('Appointment not found');
});
test('cancelling twice is rejected', () => {
  const a = service.book({ patientId: patient.id, doctorId: doctor.id, time: '2026-12-01 10:00' });
  service.cancel(a.id);
  expect(() => service.cancel(a.id)).toThrow('already cancelled');
  expect(notifier.notify).toHaveBeenCalledTimes(2);
});
