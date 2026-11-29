// Observer pattern: the Notifier is the subject, observers subscribe to it.
class Notifier {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify(event, appointment) {
    for (const observer of this.observers) {
      observer.update(event, appointment);
    }
  }
}

// Stand-in for a third-party SMS service. It has its own method name: sendText.
class ConsoleSmsGateway {
  sendText(number, text) {
    console.log(`SMS to ${number}: ${text}`);
  }
}

// Adapter pattern: makes the gateway (sendText) fit the observer interface (update).
class SmsGatewayAdapter {
  constructor(gateway, db) {
    this.gateway = gateway;
    this.db = db;
  }

  update(event, appointment) {
    const patient = this.db
      .prepare('SELECT phone FROM patients WHERE id = ?')
      .get(appointment.patient_id);
    if (!patient || !patient.phone) {
      return;
    }
    const text = `Your appointment #${appointment.id} at ${appointment.time} was ${event}.`;
    this.gateway.sendText(patient.phone, text);
  }
}

module.exports = { Notifier, ConsoleSmsGateway, SmsGatewayAdapter };