const { createDb } = require('../src/db');
const DoctorService = require('../src/doctors');

let service;

beforeEach(() => {
  service = new DoctorService(createDb(':memory:'));
});

test('adds a doctor and returns it with an id', () => {
  const doctor = service.add({ name: 'Dr. Hasan', speciality: 'Cardiology', fee: 800 });
  expect(doctor.id).toBe(1);
  expect(doctor.fee).toBe(800);
});

test('lists all doctors', () => {
  service.add({ name: 'Dr. Hasan', speciality: 'Cardiology', fee: 800 });
  service.add({ name: 'Dr. Sultana', speciality: 'Dermatology', fee: 600 });
  expect(service.getAll()).toHaveLength(2);
});

test('finds a doctor by id', () => {
  const added = service.add({ name: 'Dr. Hasan', speciality: 'Cardiology', fee: 800 });
  expect(service.findById(added.id).name).toBe('Dr. Hasan');
});

test('returns undefined for an unknown doctor', () => {
  expect(service.findById(99)).toBeUndefined();
});

test('rejects an empty name', () => {
  expect(() => service.add({ name: '', speciality: 'ENT', fee: 500 })).toThrow('Name is required');
});

test('rejects a negative fee', () => {
  expect(() => service.add({ name: 'Dr. Hasan', speciality: 'ENT', fee: -1 })).toThrow('Fee must be');
});