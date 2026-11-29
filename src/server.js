const { createDb } = require('./db');
const { createApp } = require('./app');
const { Notifier, ConsoleSmsGateway, SmsGatewayAdapter } = require('./notifications');

const db = createDb('clinic.db');
const notifier = new Notifier();
notifier.subscribe(new SmsGatewayAdapter(new ConsoleSmsGateway(), db));

const port = process.env.PORT || 3000;
createApp({ db, notifier }).listen(port, () => {
  console.log(`Clinic system running at http://localhost:${port}`);
});