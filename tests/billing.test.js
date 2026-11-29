const { calculateBill, NoDiscount, SeniorDiscount, StudentDiscount } = require('../src/billing');

test('no discount returns the full fee', () => {
  expect(calculateBill(500, new NoDiscount())).toBe(500);
});

test('senior discount gives 20 percent off', () => {
  expect(calculateBill(500, new SeniorDiscount())).toBe(400);
});

test('student discount gives 10 percent off', () => {
  expect(calculateBill(500, new StudentDiscount())).toBe(450);
});
test('negative fee is rejected', () => {
  expect(() => calculateBill(-100, new NoDiscount())).toThrow('Fee must be');
});