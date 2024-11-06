import dayjs, { Dayjs } from "dayjs";

/**
 * Formats a Dayjs date into a string
 *
 * @param rawDate - The date to be formatted
 * @returns rawDate formatted as MM/DD/YYYY or an empty string id rawDate is invalid
 */
export const formatDate = (rawDate: Dayjs | null): string => {
  if (!dayjs.isDayjs(rawDate)) {
    return "";
  } else {
    return rawDate.format("MM/DD/YYYY");
  }
};

/**
 * Formats a Dayjs date into a string
 *
 * @param rawDate - The date to be formatted
 * @returns rawDate formatted as h:mm a or an empty string id rawDate is invalid
 */
export const formatTime = (rawDate: Dayjs | null): string => {
  if (!dayjs.isDayjs(rawDate)) {
    return "";
  } else {
    return rawDate.format("h:mm a");
  }
};

/**
 * Converts seconds into a string with minutes and seconds
 *
 * @param value - number of seconds to be converted
 * @returns value in seconds formatted to mm:ss
 */
export const formatMinutesSeconds = (value: number) => {
  const minutes = Math.floor(value / 60).toString();
  const seconds = (Math.floor(value) % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
};
