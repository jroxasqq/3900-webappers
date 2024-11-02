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
