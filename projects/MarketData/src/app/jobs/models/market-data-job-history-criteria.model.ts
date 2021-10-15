import { ExtractionTemplate } from "../../common/enums.enum";

export class MarketDataJobHistorySearchCriteria {
  jobName: string;
  Required;
  isExceptionOccured: boolean = false;
  extractionTemplate: ExtractionTemplate;
  isSingleRecurrence: boolean = false;
  IsCancelledTimeOut: boolean = false;
  createdOnStart: Date;
  createdOnEnd: Date;
  pageNo: number;
  pageSize: number;
}
