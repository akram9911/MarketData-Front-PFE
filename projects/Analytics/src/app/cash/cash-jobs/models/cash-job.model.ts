export class CashJob {
  EndUserFriendlyName: string;
  DueTime: string;
  Period: string;
  IsScheduled: boolean;
  State: CashJobState;
  FirstExecution: Date;
  IsSingleRecurrence: boolean;
  TimeOut: string;
}

export class CashJobState {
  IsRunning: boolean;
  IsCancelled: boolean;
  LastRunDate: Date;
  LastEndDate: Date;
  LastExceptionDescription: string;
}
