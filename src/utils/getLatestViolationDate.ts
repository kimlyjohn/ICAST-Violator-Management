import type { Violation } from "../types/violator.types";

const getLatestViolationDate = (violations: Violation[]): Date | null => {
  if (violations.length === 0) return null; // Handle empty array case

  const latestTimestamp = Math.max(
    ...violations.map((violation) =>
      new Date(violation.violation_date).getTime()
    )
  );

  return new Date(latestTimestamp); // Convert the timestamp back to a Date object
};

export default getLatestViolationDate;