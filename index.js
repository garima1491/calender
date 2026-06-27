const month = document.getElementById("month");
const dayName = document.getElementById("day-name");
const dayNumber = document.getElementById("day-number");
const year = document.getElementById("year");

const date = new Date();

const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

const months = [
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
  "December"
];

month.innerHTML = months[date.getMonth()];
dayName.innerHTML = weekDays[date.getDay()];
dayNumber.innerHTML = date.getDate();
year.innerHTML = date.getFullYear();

