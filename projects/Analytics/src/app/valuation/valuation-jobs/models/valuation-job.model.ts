import { State } from "projects/PricingData/src/app/job-monitor/models/job.model";

export class ValuationJob {
  EndUserFriendlyName: string;
  DueTime: string;
  Period: string;
  IsScheduled: boolean;
  State: State;
  FirstExecution: Date;
  IsSingleRecurrence: boolean;
  TimeOut: string;
}

export class ValuationJobHistory {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  EndUserFriendlyName: string;
  PeriodMinutes: number;
  FirstExecution: Date;
  IsSingleRecurrence: boolean;
  TimeOutMinutes: number;
  IsCancelled: boolean;
  ExceptionOccured: string;
  StartDate: Date;
  EndDate: Date;
}
