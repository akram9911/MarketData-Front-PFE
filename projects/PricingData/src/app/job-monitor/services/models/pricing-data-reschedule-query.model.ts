export class PricingDataReScheduleQuery {
  jobName: StringConstructor;
  ExecutionDateTime: Date;
  jobPeriod: JobPeriod;
  periodValue: number;
}

export enum JobPeriod {
  Days = 1,
  Hours,
  Minutes
}

export const JobPeriodMap = new Map<number, string>([
  [JobPeriod.Days , "Days"],
  [JobPeriod.Hours , "Hours"],
  [JobPeriod.Minutes , "Minutes"],
])
