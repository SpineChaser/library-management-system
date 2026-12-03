import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T10:00:00.000Z');
  const ratePerDay = 50;

  it('should return zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-01T10:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(0);
  });

  it('should calculate a fine for a late return', () => {
    const returnDate = new Date('2026-12-03T11:00:00.000Z');

    // 2 days and 1 hour late counts as 3 days.
    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(150);
  });

  it('should return zero when a book is returned early', () => {
    const returnDate = new Date('2026-12-01T09:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(0);
  });
});