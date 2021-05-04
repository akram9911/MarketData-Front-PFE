export enum DayOfWeek {
  Sunday,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
}

export const DayOfWeekMap = new Map<number, string>([
  [DayOfWeek.Sunday , "Sunday"] ,
  [DayOfWeek.Monday , "Monday"] ,
  [DayOfWeek.Tuesday , "Tuesday"] ,
  [DayOfWeek.Wednesday , "Wednesday"] ,
  [DayOfWeek.Thursday , "Thursday"] ,
  [DayOfWeek.Friday , "Friday"] ,
  [DayOfWeek.Saturday , "Saturday"] ,
])
