export enum HolidayRecurrence{
    Once,
    Weekly,
    Monthly,
    Annually
}

export const HolidayRecurrenceMap = new Map<number, string>([
    [HolidayRecurrence.Once,"Once"],
    [HolidayRecurrence.Weekly,"Weekly"],
    [HolidayRecurrence.Monthly,"Monthly"],
    [HolidayRecurrence.Annually,"Annually"]
  ]);
  
