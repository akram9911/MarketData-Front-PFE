export enum Month {
  January = 1,
  February,
  March,
  April,
  May,
  June,
  July,
  August,
  September,
  October,
  November,
  December,
}

export const MonthMap = new Map<number, string>([
  [Month.January, "January"],
  [Month.February, "February"],
  [Month.March, "March"],
  [Month.April, "April"],
  [Month.May, "May"],
  [Month.June, "June"],
  [Month.July, "July"],
  [Month.August, "August"],
  [Month.September, "September"],
  [Month.October, "October"],
  [Month.November, "November"],
  [Month.December, "December"],
]);
