class DoctorService {
  constructor(db) {
    this.db = db;
  }

  add({ name, speciality, fee }) {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Name is required');
    }
    if (typeof fee !== 'number' || fee < 0) {
      throw new Error('Fee must be a number of zero or more');
    }
    const result = this.db
      .prepare('INSERT INTO doctors (name, speciality, fee) VALUES (?, ?, ?)')
      .run(name.trim(), speciality, fee);
    return { id: Number(result.lastInsertRowid), name: name.trim(), speciality, fee };
  }

  getAll() {
    return this.db.prepare('SELECT * FROM doctors ORDER BY id').all();
  }

  findById(id) {
    return this.db.prepare('SELECT * FROM doctors WHERE id = ?').get(id);
  }
}

module.exports = DoctorService;