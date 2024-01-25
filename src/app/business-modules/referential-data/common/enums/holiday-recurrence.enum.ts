export enum HolidayRecurrence {
  Once,
  Weekly,
  Monthly,
  Annually,
  DayOfWeekOrder,
  HolidaysList,
}

export const HolidayRecurrenceMap = new Map<number, string>([
  [HolidayRecurrence.Once, "Once"],
  [HolidayRecurrence.Weekly, "Weekly"],
  [HolidayRecurrence.Monthly, "Monthly"],
  [HolidayRecurrence.Annually, "Annually"],
  [HolidayRecurrence.DayOfWeekOrder, "DayOfWeekOrder"],
  [HolidayRecurrence.HolidaysList, "HolidaysList"],
]);
