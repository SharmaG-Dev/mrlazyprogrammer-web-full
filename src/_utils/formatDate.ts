import moment from "moment";

type TimestampType = 
  | Date 
  | string 
  | number 
  | null 
  | undefined 
  | { toDate: () => Date } 
  | { seconds: number; nanoseconds?: number };

/**
 * Formats a date, string, or number using moment.js
 * Optimized for Postgres/Prisma Date objects, with fallback for Firestore-style objects.
 */
export const formatDate = (timestamp: TimestampType) => {
  if (!timestamp) return "N/A";

  let dateValue: Date | string | number = timestamp as Date | string | number;

  // Handle Firestore-style timestamp objects (seconds/nanoseconds) or legacy objects
  if (typeof timestamp === "object" && timestamp !== null) {
    if ("toDate" in timestamp && typeof timestamp.toDate === "function") {
      dateValue = timestamp.toDate();
    } else if ("seconds" in timestamp && typeof timestamp.seconds === "number") {
      dateValue = new Date(timestamp.seconds * 1000 + (timestamp.nanoseconds || 0) / 1000000);
    }
  }

  const m = moment(dateValue);

  if (!m.isValid()) {
    return "Invalid Date";
  }

  // Professional display format: 07 May 2026, 12:50:37 PM
  return m.format("DD MMMM YYYY, hh:mm:ss A");
};
