import { ExtractionTemplate } from "projects/MarketData/src/app/common/enums.enum";

export class PricingDataJobHistorySearchCriteria {
  jobName: string;
  isExceptionOccured: boolean;
  isSingleRecurrence: boolean = null;
  IsCancelledTimeOut: boolean = null;
  createdOnStart: Date;
  createdOnEnd: Date;
  pageNo: number;
  pageSize: number;
}
