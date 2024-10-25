export const formatDate = (rawDate: Date | null): string => {
  if (rawDate === null) {
    return "";
  } else {
    return rawDate.toLocaleDateString();
  }
};

export const formatTime = (rawDate: Date | null): string => {
  if (rawDate === null) {
    return ";";
  } else {
    const hours = rawDate.getHours();
    const minutes = rawDate.getMinutes();
    const ampm = hours >= 12 ? "pm" : "am";

    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

    return `${formattedHours}:${formattedMinutes} ${ampm}`;
  }
};
