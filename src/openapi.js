// OpenAPI description of the clinic API, shown by Swagger UI at /api-docs.
module.exports = {
  openapi: '3.0.0',
  info: { title: 'Clinic Appointment System API', version: '1.0.0' },
  paths: {
    '/api/patients': {
      get: { summary: 'List patients', responses: { 200: { description: 'List of patients' } } },
      post: {
        summary: 'Add a patient',
        requestBody: { content: { 'application/json': { schema: { type: 'object',
          properties: { name: { type: 'string' }, phone: { type: 'string' }, age: { type: 'integer' } } } } } },
        responses: { 201: { description: 'Patient created' }, 400: { description: 'Invalid data' } },
      },
    },
    '/api/doctors': {
      get: { summary: 'List doctors', responses: { 200: { description: 'List of doctors' } } },
      post: {
        summary: 'Add a doctor',
        requestBody: { content: { 'application/json': { schema: { type: 'object',
          properties: { name: { type: 'string' }, speciality: { type: 'string' }, fee: { type: 'number' } } } } } },
        responses: { 201: { description: 'Doctor created' }, 400: { description: 'Invalid data' } },
      },
    },
    '/api/appointments': {
      get: { summary: 'List appointments', responses: { 200: { description: 'List of appointments' } } },
      post: {
        summary: 'Book an appointment',
        requestBody: { content: { 'application/json': { schema: { type: 'object',
          properties: { patientId: { type: 'integer' }, doctorId: { type: 'integer' }, time: { type: 'string', example: '2026-12-01 10:00' } } } } } },
        responses: { 201: { description: 'Appointment booked' }, 400: { description: 'Double booking or invalid data' } },
      },
    },
    '/api/appointments/{id}': {
      delete: {
        summary: 'Cancel an appointment',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Appointment cancelled' }, 404: { description: 'Not found' } },
      },
    },
    '/api/appointments/{id}/bill': {
      get: {
        summary: 'Get the bill for an appointment',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
          { name: 'discount', in: 'query', schema: { type: 'string', enum: ['none', 'senior', 'student'] } },
        ],
        responses: { 200: { description: 'The bill' }, 400: { description: 'Bad discount or cancelled' }, 404: { description: 'Not found' } },
      },
    },
  },
};