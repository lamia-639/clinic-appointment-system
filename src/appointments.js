class AppointmentService {
  constructor(db, notifier) {
    this.db = db;
    this.notifier = notifier;
  }

  book({ patientId, doctorId, time }) {
    if (typeof time !== 'string' || time.trim() === '') {
      throw new Error('Time is required');
    }
    const patient = this.db.prepare('SELECT id FROM patients WHERE id = ?').get(patientId);
    if (!patient) {
      throw new Error('Patient not found');
    }
    const doctor = this.db.prepare('SELECT id FROM doctors WHERE id = ?').get(doctorId);
    if (!doctor) {
      throw new Error('Doctor not found');
    }
    const clash = this.db
      .prepare("SELECT id FROM appointments WHERE doctor_id = ? AND time = ? AND status = 'booked'")
      .get(doctorId, time);
    if (clash) {
      throw new Error('Doctor is already booked at this time');
    }
    const result = this.db
      .prepare('INSERT INTO appointments (patient_id, doctor_id, time) VALUES (?, ?, ?)')
      .run(patientId, doctorId, time);
    const appointment = {
      id: Number(result.lastInsertRowid),
      patient_id: patientId,
      doctor_id: doctorId,
      time,
      status: 'booked',
    };
    this.notifier.notify('booked', appointment);
    return appointment;
  }

  cancel(id) {
    const found = this.db.prepare('SELECT * FROM appointments WHERE id = ?').get(id);
    if (!found) {
      throw new Error('Appointment not found');
    }
     if (found.status === 'cancelled') {
      throw new Error('Appointment is already cancelled');
    }
    this.db.prepare("UPDATE appointments SET status = 'cancelled' WHERE id = ?").run(id);
    const appointment = { ...found, status: 'cancelled' };
    this.notifier.notify('cancelled', appointment);
    return appointment;
  }

  getAll() {
    return this.db.prepare('SELECT * FROM appointments ORDER BY id').all();
  }
}

module.exports = AppointmentService;
