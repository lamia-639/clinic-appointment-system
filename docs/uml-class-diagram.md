# UML Class Diagram

```mermaid
classDiagram
    class Patient {
        +int id
        +String name
        +String phone
        +int age
    }
    class Doctor {
        +int id
        +String name
        +String speciality
        +number fee
    }
    class Appointment {
        +int id
        +int patientId
        +int doctorId
        +String time
        +String status
    }
    class AppointmentService {
        +book(patientId, doctorId, time)
        +cancel(id)
        +addObserver(observer)
    }
    class BillingService {
        +calculateBill(fee, strategy)
    }
    class DiscountStrategy {
        <<interface>>
        +apply(fee)
    }
    class NoDiscount
    class SeniorDiscount
    class StudentDiscount
    class Observer {
        <<interface>>
        +update(event)
    }
    class NotificationObserver {
        +update(event)
    }
    class SmsGatewayAdapter {
        +send(message)
    }

    Patient "1" --> "0..*" Appointment : has
    Doctor "1" --> "0..*" Appointment : has
    AppointmentService ..> Appointment : creates
    AppointmentService --> Observer : notifies
    Observer <|.. NotificationObserver
    NotificationObserver --> SmsGatewayAdapter : uses
    BillingService --> DiscountStrategy : uses
    DiscountStrategy <|.. NoDiscount
    DiscountStrategy <|.. SeniorDiscount
    DiscountStrategy <|.. StudentDiscount
```