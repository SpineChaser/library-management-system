/**
 * Calculates a late-return fine.
 *
 * Any part of a day overdue is counted as one full day.
 * Returns zero when the book is returned on or before its due date.
 */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  const overdueMilliseconds =
    returnDate.getTime() - dueDate.getTime();

  const overdueDays = Math.max(
    0,
    Math.ceil(overdueMilliseconds / millisecondsPerDay),
  );

  return overdueDays * ratePerDay;
}