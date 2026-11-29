const { calculateBill, NoDiscount, SeniorDiscount } = require('../src/billing');

test('no discount returns the full fee', () => {
  expect(calculateBill(500, new NoDiscount())).toBe(500);
});

test('senior discount gives 20 percent off', () => {
  expect(calculateBill(500, new SeniorDiscount())).toBe(400);
});