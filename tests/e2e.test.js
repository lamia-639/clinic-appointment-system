const path = require('path');
const fs = require('fs');
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { createDb } = require('../src/db');
const { createApp } = require('../src/app');

jest.setTimeout(60000);

const DRIVER_PATH = path.join(__dirname, '..', 'drivers', 'chromedriver.exe');

let driver;
let server;
let baseUrl;

beforeAll(async () => {
  // Start the real app on any free port, with an in-memory database.
  const app = createApp({ db: createDb(':memory:'), notifier: { notify: jest.fn() } });
  server = app.listen(0);
  baseUrl = `http://localhost:${server.address().port}`;

  if (!fs.existsSync(DRIVER_PATH)) {
    throw new Error('chromedriver.exe not found at ' + DRIVER_PATH);
  }

  // A hidden (headless) Chrome, controlled by the local chromedriver.
  const options = new chrome.Options().addArguments('--headless=new', '--window-size=1280,900');
  const service = new chrome.ServiceBuilder(DRIVER_PATH);
  driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .setChromeService(service)
    .build();
});

afterAll(async () => {
  if (driver) await driver.quit();
  if (server) server.close();
});

test('adds a patient through the page', async () => {
  await driver.get(baseUrl);
  await driver.findElement(By.id('patient-name')).sendKeys('Rina');
  await driver.findElement(By.id('patient-phone')).sendKeys('01700000000');
  await driver.findElement(By.id('patient-age')).sendKeys('30');
  await driver.findElement(By.id('add-patient')).click();
  await driver.wait(until.elementLocated(By.css('#book-patient option')), 5000);
  const message = await driver.findElement(By.id('message')).getText();
  expect(message).toBe('Patient added');
});

test('books an appointment and rejects a double booking', async () => {
  await driver.findElement(By.id('doctor-name')).sendKeys('Dr. Hasan');
  await driver.findElement(By.id('doctor-speciality')).sendKeys('Cardiology');
  await driver.findElement(By.id('doctor-fee')).sendKeys('1000');
  await driver.findElement(By.id('add-doctor')).click();
  await driver.wait(until.elementLocated(By.css('#book-doctor option')), 5000);

  await driver.findElement(By.id('book-time')).sendKeys('2026-12-01 10:00');
  await driver.findElement(By.id('book')).click();
  await driver.wait(until.elementLocated(By.css('li.appointment')), 5000);

  await driver.findElement(By.id('book')).click(); // same time again
  await driver.wait(
    until.elementTextContains(driver.findElement(By.id('message')), 'already booked'),
    5000
  );
  const items = await driver.findElements(By.css('li.appointment'));
  expect(items).toHaveLength(1);
});