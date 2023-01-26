import { ExtractionTemplate } from "../../common/enums.enum";

export class MarketDataJobHistorySearchCriteria {
  jobName: string;
  Required;
  isExceptionOccured = false;
  extractionTemplate: ExtractionTemplate;
  isSingleRecurrence = false;
  IsCancelledTimeOut = false;
  createdOnStart: Date;
  createdOnEnd: Date;
  pageNo: number;
  pageSize: number;
}
