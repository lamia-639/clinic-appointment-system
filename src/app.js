const express = require('express');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const openapi = require('./openapi');
const PatientService = require('./patients');
const DoctorService = require('./doctors');
const AppointmentService = require('./appointments');
const { calculateBill, NoDiscount, SeniorDiscount, StudentDiscount } = require('./billing');

const DISCOUNTS = {
  none: new NoDiscount(),
  senior: new SeniorDiscount(),
  student: new StudentDiscount(),
};

function createApp({ db, notifier }) {
  const app = express();
  const patients = new PatientService(db);
  const doctors = new DoctorService(db);
  const appointments = new AppointmentService(db, notifier);

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

  // Runs a handler and turns thrown errors into an error response.
  const handle = (fn, status = 200) => (req, res) => {
    try {
      res.status(status).json(fn(req));
    } catch (error) {
      const code = error.message.includes('not found') ? 404 : 400;
      res.status(code).json({ error: error.message });
    }
  };

  app.get('/api/patients', handle(() => patients.getAll()));
  app.post('/api/patients', handle((req) => patients.add(req.body), 201));

  app.get('/api/doctors', handle(() => doctors.getAll()));
  app.post('/api/doctors', handle((req) => doctors.add(req.body), 201));

  app.get('/api/appointments', handle(() => appointments.getAll()));
  app.post('/api/appointments', handle((req) => appointments.book(req.body), 201));
  app.delete('/api/appointments/:id', handle((req) => appointments.cancel(Number(req.params.id))));

  app.get('/api/appointments/:id/bill', handle((req) => {
    const appointment = db.prepare('SELECT * FROM appointments WHERE id = ?').get(Number(req.params.id));
    if (!appointment) {
      throw new Error('Appointment not found');
    }
    if (appointment.status === 'cancelled') {
      throw new Error('Appointment is cancelled');
    }
    const doctor = doctors.findById(appointment.doctor_id);
    const discount = req.query.discount || 'none';
    const strategy = DISCOUNTS[discount];
    if (!strategy) {
      throw new Error('Discount must be none, senior or student');
    }
    return { fee: doctor.fee, discount, total: calculateBill(doctor.fee, strategy) };
  }));

  return app;
}

module.exports = { createApp };