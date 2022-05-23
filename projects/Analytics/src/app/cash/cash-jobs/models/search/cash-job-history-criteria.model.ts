export class CashJobHistoryCriteria {
  jobName: string;
  isExceptionOccured: boolean;
  isSingleRecurrence: boolean = null;
  IsCancelledTimeOut: boolean = null;
  createdOnStart: Date;
  createdOnEnd: Date;
  pageNo: number;
  pageSize: number;
}
