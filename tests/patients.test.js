const { createDb } = require('../src/db');
const PatientService = require('../src/patients');

let service;

beforeEach(() => {
  service = new PatientService(createDb(':memory:'));
});

test('adds a patient and returns it with an id', () => {
  const patient = service.add({ name: 'Rahim', phone: '01700000000', age: 40 });
  expect(patient.id).toBe(1);
  expect(patient.name).toBe('Rahim');
});
test('lists all patients', () => {
  service.add({ name: 'Rahim', phone: '017', age: 40 });
  service.add({ name: 'Karim', phone: '018', age: 30 });
  expect(service.getAll()).toHaveLength(2);
});

test('finds patients by part of the name', () => {
  service.add({ name: 'Rahim', phone: '017', age: 40 });
  service.add({ name: 'Karim', phone: '018', age: 30 });
  const found = service.findByName('Rah');
  expect(found).toHaveLength(1);
  expect(found[0].name).toBe('Rahim');
});
test('rejects an empty name', () => {
  expect(() => service.add({ name: '  ', phone: '017', age: 40 })).toThrow('Name is required');
});

test('rejects an invalid age', () => {
  expect(() => service.add({ name: 'Rahim', phone: '017', age: -5 })).toThrow('Age must be');
});