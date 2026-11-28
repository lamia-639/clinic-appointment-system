# Requirements

## Functional requirements (what the system does)

| ID | Requirement |
| --- | --- |
| FR1 | Add and view patients (name, phone, age). |
| FR2 | Add doctors with speciality and consultation fee. |
| FR3 | Book an appointment for a patient with a doctor at a date and time. |
| FR4 | Reject a booking if the doctor already has an appointment at that time. |
| FR5 | Cancel an appointment. |
| FR6 | Generate a bill with the doctor's fee and a discount (for example for senior citizens). |
| FR7 | Send a confirmation message after an appointment is booked. |

## Non-functional requirements (how well it works)

| ID | Requirement |
| --- | --- |
| NFR1 | Data is saved permanently in SQLite and is not lost when the program restarts. |
| NFR2 | Every page responds in under 2 seconds. |
| NFR3 | A new feature (for example a new discount type) can be added without changing old code. |
| NFR4 | The interface is simple enough for a receptionist to use without training. |

## User stories

1. As a receptionist, I want to book an appointment, so that the patient has a confirmed time.
2. As a receptionist, I want the system to stop double booking, so that one doctor is never in two places at the same time.
3. As a clinic owner, I want a bill with discounts, so that payment is quick and correct.
4. As a patient, I want a confirmation message, so that I remember my appointment.