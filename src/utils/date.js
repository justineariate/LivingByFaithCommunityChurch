export const MONTHS_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function parseDate(iso) {
  return new Date(`${iso}T12:00:00`);
}

export function dateParts(iso) {
  const date = parseDate(iso);
  return {
    month: MONTHS_SHORT[date.getMonth()],
    monthLong: MONTHS_LONG[date.getMonth()],
    day: date.getDate(),
    weekday: WEEKDAYS[date.getDay()],
    year: date.getFullYear(),
    long: `${MONTHS_LONG[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`,
  };
}

function to24Hour(time) {
  const match = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return { hours: 9, minutes: 0 };
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return { hours, minutes: Number(match[2]) };
}

function stamp(iso, time) {
  const date = parseDate(iso);
  const { hours, minutes } = to24Hour(time);
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(
    hours
  )}${pad(minutes)}00`;
}

export function downloadICS(event, church) {
  const start = stamp(event.date, event.time);
  const end = stamp(event.date, event.endTime || event.time);
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Living by Faith Community Church//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@livingbyfaith.church`,
    `DTSTAMP:${start}`,
    `DTSTART;TZID=Asia/Manila:${start}`,
    `DTEND;TZID=Asia/Manila:${end}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.location}, ${church.address}`,
    `DESCRIPTION:${event.description.replace(/\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
