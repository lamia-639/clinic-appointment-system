# Clinic Appointment System

![CI](https://github.com/lamia-639/clinic-appointment-system/actions/workflows/ci.yml/badge.svg)

A web application for managing patients, doctors, appointments and billing in a small clinic.
Built with JavaScript (Node.js), Express and SQLite for CSE 3206 Software Engineering Sessional (RUET).

## Features
- Add and view patients and doctors
- Book and cancel appointments; double booking of a doctor is rejected
- Bill with a discount (none, senior, student)
- SMS confirmation after booking (simulated: printed in the console)
- Swagger API documentation at `/api-docs`

## Technology
Node.js 22, Express, SQLite (`better-sqlite3`), Jest, supertest, Selenium WebDriver,
Swagger/OpenAPI, GitHub Actions.

## Install
```
git clone https://github.com/lamia-639/clinic-appointment-system.git
cd clinic-appointment-system
npm install
```

## Run
```
npm start
```
Open http://localhost:3000 for the web page and http://localhost:3000/api-docs for the API documentation.
Data is saved in `clinic.db`.

## Test
```
npm test            # all tests, including the Selenium browser test
npm run coverage    # tests with a coverage report (80% threshold)
```
The Selenium test needs Chrome and a matching `drivers/chromedriver.exe`
(not stored in Git). GitHub Actions runs the other tests on every push and pull request.

## Project structure
```
src/       db.js, patients.js, doctors.js, appointments.js, billing.js,
           notifications.js, app.js (Express), openapi.js (Swagger), server.js
tests/     one test file per module, api.test.js (supertest), e2e.test.js (Selenium)
public/    index.html (web page)
docs/      requirements, process model, design patterns, UML, mock-ups, learning log
```

## Design patterns
| Pattern | Where |
| --- | --- |
| Strategy | Billing discounts in `src/billing.js` |
| Observer | `Notifier` in `src/notifications.js` |
| Adapter | `SmsGatewayAdapter` in `src/notifications.js` |

## Git workflow
Feature branches (`feature/...`, `docs/...`), pull requests with review comments, Conventional
Commit messages (`test:`, `feat:`, `fix:`, `docs:`, `ci:`). Each module was written test first (TDD).

## Documentation
See the `docs/` folder: requirements, process model, design patterns, UML class diagram,
mock-ups and the learning log.

## AI assistance
An AI assistant (Claude) was used as a tutor and for drafting. I ran, reviewed and can explain all of the code.
