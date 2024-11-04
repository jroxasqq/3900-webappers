import dayjs, { Dayjs } from "dayjs";

export const formatDate = (rawDate: Dayjs | null): string => {
  if (!dayjs.isDayjs(rawDate)) {
    return "";
  } else {
    return rawDate.format("MM/DD/YYYY");
  }
};

export const formatTime = (rawDate: Dayjs | null): string => {
  if (!dayjs.isDayjs(rawDate)) {
    return "";
  } else {
    return rawDate.format("h:mm a");
  }
};

export const formatMinutesSeconds = (value: number) => {
  const minutes = Math.floor(value / 60).toString();
  const seconds = (Math.floor(value) % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
};
