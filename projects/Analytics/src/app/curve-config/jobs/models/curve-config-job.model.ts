export class CurveConfigJob {
  EndUserFriendlyName: string;
  DueTime: string;
  Period: string;
  IsScheduled: boolean;
  State: CurveConfigJobState;
  FirstExecution: Date;
  IsSingleRecurrence: boolean;
  TimeOut: string;
}

export class CurveConfigJobState {
  IsRunning: boolean;
  IsCancelled: boolean;
  LastRunDate: Date;
  LastEndDate: Date;
  LastExceptionDescription: string;
}
