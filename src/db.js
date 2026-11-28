const Database = require('better-sqlite3');

function createDb(file = 'clinic.db') {
  const db = new Database(file);

  db.exec(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      age INTEGER
    );

    CREATE TABLE IF NOT EXISTS doctors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      speciality TEXT,
      fee REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER NOT NULL REFERENCES patients(id),
      doctor_id INTEGER NOT NULL REFERENCES doctors(id),
      time TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'booked'
    );
  `);

  return db;
}

module.exports = { createDb };