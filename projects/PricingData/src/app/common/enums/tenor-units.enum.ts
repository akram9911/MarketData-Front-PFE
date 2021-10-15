export enum TenorUnit {
  Day = 1,
  Week,
  Month,
  Year,
}

// export interface ITenorUnit{
//   [key: TenorUnit]: string;
// }

export const TenorUnitMap = new Map<number, string>([
  [TenorUnit.Day, "Day"],
  [TenorUnit.Week, "Week"],
  [TenorUnit.Month, "Month"],
  [TenorUnit.Year, "Year"],
]);
