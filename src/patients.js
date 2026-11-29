class PatientService {
  constructor(db) {
    this.db = db;
  }

    add({ name, phone, age }) {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Name is required');
    }
    if (!Number.isInteger(age) || age < 0 || age > 120) {
      throw new Error('Age must be a whole number from 0 to 120');
    }
    const result = this.db
      .prepare('INSERT INTO patients (name, phone, age) VALUES (?, ?, ?)')
      .run(name.trim(), phone, age);
    return { id: Number(result.lastInsertRowid), name: name.trim(), phone, age };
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