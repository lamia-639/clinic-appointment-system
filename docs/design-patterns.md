# Design Patterns

| Pattern | Category | Where it is used | Problem it solves | Alternative I rejected and why |
| --- | --- | --- | --- | --- |
| Strategy | Behavioral | Billing discounts (NoDiscount, SeniorDiscount, StudentDiscount) | Discount rules change often. Each rule is in its own class, so a new rule is a new class and the billing code does not change. | A long if / else chain inside calculateBill(). Every new discount would need editing and re-testing old code. |
| Observer | Behavioral | AppointmentService tells its observers when an appointment is booked | The booking code should not know who needs to be told. Observers subscribe, and the service only announces that a booking happened. | Calling sendSms() directly inside book(). Booking would then be tied to SMS and hard to test. |
| Adapter | Structural | SmsGatewayAdapter wraps the outside SMS service | The outside service has its own awkward interface. The adapter hides it behind one simple send(message) method, so it can be replaced, or mocked in tests. | Calling the outside service directly from many places. Changing the provider would mean changing many files. |