/**
 * Job History Model
 */
export class PricingDataJobHistory {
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
