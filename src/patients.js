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

  getAll() {
    return this.db.prepare('SELECT * FROM patients ORDER BY id').all();
  }

  findByName(text) {
    return this.db
      .prepare('SELECT * FROM patients WHERE name LIKE ? ORDER BY id')
      .all(`%${text}%`);
  }
}

module.exports = PatientService;