export class MarketDataJob {
  EndUserFriendlyName: string;
  DueTime: string;
  Period: string;
  IsScheduled: boolean;
  State: MarketDataJobState;
  FirstExecution: Date;
  IsSingleRecurrence: boolean;
  TimeOut: string;
}

export class MarketDataJobState {
  IsRunning: boolean;
  IsCancelled: boolean;
  LastRunDate: Date;
  LastEndDate: Date;
  LastExceptionDescription: string;
}
