# Learning Log

| Date | What I tried | What went wrong | How I solved it | Resource used | How good was the resource |
| --- | --- | --- | --- | --- | --- |
| 2026-11-29 | Cloned the GitHub repo and set up the project | I made a second nested copy of the repo and git push failed | Found the extra folder with the terminal path and used only one folder | Claude (AI assistant) | Clear, step by step |
| 2026-11-29 | Created package.json with npm init -y | npm said package.json must be actual JSON | Deleted the broken file and created it again | Claude (AI assistant) | Clear |
| 2026-11-29 | Added the mock-up pictures | Dragging pictures into VS Code did not work | Copied them with Windows File Explorer | Claude (AI assistant) | Helpful |
| 2026-11-29 | Learned about in-memory SQLite for testing and the TDD red step | Nothing significant went wrong | Followed the guide and practised the steps | Claude (AI assistant) | Very helpful; explained the steps clearly |
| 2026-11-29 | Built the billing module with TDD and the Strategy pattern (NoDiscount, SeniorDiscount, StudentDiscount) | I pasted the test code and the source code into one file, which would cause a "has already been declared" error | I learned that tests go in tests/billing.test.js and the real code goes in src/billing.js, and the test file only imports the code with require | Claude (AI assistant) | Clear and step by step, but I needed the file split explained a second time |
| A mock is a fake object. `jest.fn()` records how it was called, so a test can check that `notify` was called without sending a real SMS. | Writing the "sends a notification" test | tests/appointments.test.js |
| The notifier is passed into the constructor, so the service does not depend on how messages are sent. | Setting up `beforeEach` in the appointments tests | src/appointments.js |
| A review comment led to a bug fix: cancelling twice sent two notifications, so I added a test first and then the check. | My own PR review | PR on feature/appointments-module |
| Express routes map an address like GET /api/patients to a service method. The route stays thin and the logic stays in the tested service. | Writing src/app.js | src/app.js |
| supertest calls the app directly, so API tests need no real server or port. | Writing api.test.js | tests/api.test.js |
| createApp receives db and notifier as parameters, so tests can pass an in-memory database and a mock. | Setting up beforeEach in api.test.js | src/app.js |
| A review comment found that cancelled appointments could still be billed, so I added a test and a check. | My own PR review | PR on feature/web-api |