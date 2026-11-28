const { createDb } = require('../src/db');

test('creates the three tables', () => {
  const db = createDb(':memory:');
  const rows = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
    .all();
  const names = rows.map((row) => row.name);
  expect(names).toEqual(expect.arrayContaining(['patients', 'doctors', 'appointments']));
});

test('can insert and read a patient', () => {
  const db = createDb(':memory:');
  db.prepare('INSERT INTO patients (name, phone, age) VALUES (?, ?, ?)')
    .run('Rahim', '01700000000', 40);
  const patient = db.prepare('SELECT * FROM patients WHERE name = ?').get('Rahim');
  expect(patient.age).toBe(40);
});