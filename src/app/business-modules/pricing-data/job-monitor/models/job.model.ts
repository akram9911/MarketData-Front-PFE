export class PricingDataJob {
  EndUserFriendlyName: string;
  DueTime: string;
  Period: string;
  IsScheduled: boolean;
  State: State;
  FirstExecution: Date;
  IsSingleRecurrence: boolean;
  TimeOut: string;
}

export class State {
  IsRunning: boolean;
  IsCancelled: boolean;
  LastRunDate?: any;
  LastEndDate?: any;
  LastExceptionDescription?: any;
}
