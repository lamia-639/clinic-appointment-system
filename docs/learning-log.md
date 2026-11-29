# Learning Log

| Date | What I tried | What went wrong | How I solved it | Resource used | How good was the resource |
| --- | --- | --- | --- | --- | --- |
| 2026-11-29 | Cloned the GitHub repo and set up the project | I made a second nested copy of the repo and git push failed | Found the extra folder with the terminal path and used only one folder | Claude (AI assistant) | Clear, step by step |
| 2026-11-29 | Created package.json with npm init -y | npm said package.json must be actual JSON | Deleted the broken file and created it again | Claude (AI assistant) | Clear |
| 2026-11-29 | Added the mock-up pictures | Dragging pictures into VS Code did not work | Copied them with Windows File Explorer | Claude (AI assistant) | Helpful |
| 2026-11-29 | Learned about in-memory SQLite for testing and the TDD red step | Nothing significant went wrong | Followed the guide and practised the steps | Claude (AI assistant) | Very helpful; explained the steps clearly |
| 2026-11-29 | Built the billing module with TDD and the Strategy pattern (NoDiscount, SeniorDiscount, StudentDiscount) | I pasted the test code and the source code into one file, which would cause a "has already been declared" error | I learned that tests go in tests/billing.test.js and the real code goes in src/billing.js, and the test file only imports the code with require | Claude (AI assistant) | Clear and step by step, but I needed the file split explained a second time |
| 2026-11-29 | Wrote AppointmentService and tested it with a mock notifier (jest.fn()) | Nothing broke, but my own PR review found that cancelling twice sent two notifications | Wrote a test first, then added a check that rejects an already cancelled appointment | Claude (AI assistant) | Clear; the mock idea became easy once I saw it in a test |
| 2026-11-29 | Built the Notifier (Observer) and SmsGatewayAdapter (Adapter) | I pasted git commands into src/notifications.js and Jest gave a SyntaxError | Replaced the file with only the code; commands go in the terminal | Claude (AI assistant) | Helpful once I sent the exact error |
| 2026-11-29 | Built the Express API and web page, tested with supertest | api.test.js was in src/tests, so Jest could not find ../src/db | Moved it to tests/ | Claude (AI assistant) | Clear |
| 2026-11-29 | A review comment on the web-api PR | Cancelled appointments could still be billed | Test first, then a check returning 400 | My own PR review | Good habit: review finds real bugs |
| 2026-11-29 | Wrote a Selenium test with headless Chrome | Selenium Manager could not download the driver | Downloaded chromedriver.exe by hand and pointed Selenium to it | Claude (AI assistant), Selenium docs | Fine, but the driver setup took time |
| 2026-11-29 | Merged the Selenium and Swagger branches | My e2e file vanished after I switched to main | It was on another branch; merged it with a pull request | Claude (AI assistant) | Clear explanation of branches |
| 2026-11-29 | Learned Swagger/OpenAPI (new tool) and wrote src/openapi.js | Needed to learn the OpenAPI format | Described every route and mounted /api-docs | Swagger docs, Claude (AI assistant) | Good, with examples |
| 2026-11-29 | Created a merge conflict on purpose and resolved it | A conflict marker line stayed in README.md | Removed it in a follow-up commit; now I search for <<<<<<< before committing | Claude (AI assistant) | Clear |
| 2026-11-29 | Set up GitHub Actions CI | The Selenium driver is not in Git, so e2e cannot run on GitHub | CI skips e2e; it runs locally | GitHub Actions docs, Claude (AI assistant) | Good |
