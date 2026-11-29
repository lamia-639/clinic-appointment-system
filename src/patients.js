class PatientService {
  constructor(db) {
    this.db = db;
  }

  add({ name, phone, age }) {
    const result = this.db
      .prepare('INSERT INTO patients (name, phone, age) VALUES (?, ?, ?)')
      .run(name, phone, age);
    return { id: Number(result.lastInsertRowid), name, phone, age };
  }
}

module.exports = PatientService;