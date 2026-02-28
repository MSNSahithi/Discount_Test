const applyDiscount = require('./applyDiscount');

describe('applyDiscount Test Cases', () => {

  test('Negative price throws error', () => {
    expect(() => applyDiscount(-100, 'vip', 'SAVE20'))
      .toThrow('Invalid price');
  });

  test('Zero price returns 0', () => {
    expect(applyDiscount(0, 'vip', 'SAVE20')).toBe(0);
  });

  test('VIP without coupon', () => {
    expect(applyDiscount(100, 'vip', null)).toBe(85);
  });

  test('Regular without coupon', () => {
    expect(applyDiscount(100, 'regular', null)).toBe(95);
  });

  test('Unknown customer type', () => {
    expect(applyDiscount(100, 'guest', null)).toBe(100);
  });

  test('VIP with SAVE20 coupon', () => {
    expect(applyDiscount(100, 'vip', 'SAVE20')).toBe(80);
  });

  test('VIP with SAVE10 coupon (VIP discount higher)', () => {
    expect(applyDiscount(100, 'vip', 'SAVE10')).toBe(85);
  });

  test('Regular with SAVE10 coupon', () => {
    expect(applyDiscount(100, 'regular', 'SAVE10')).toBe(90);
  });

  test('Decimal rounding case', () => {
    expect(applyDiscount(99.99, 'regular', null)).toBe(94.99);
  });

});