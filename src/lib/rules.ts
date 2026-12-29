export function calculateLateMinutes(returnStartedAt: Date, agreedReturnAt: Date) {
  return Math.max(0, Math.floor((returnStartedAt.getTime() - agreedReturnAt.getTime()) / 60000));
}
