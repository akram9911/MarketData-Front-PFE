import { DatePipe } from "@angular/common";
import { Injectable } from "@angular/core";
import * as moment from "moment";
import { LONGDATE, SHORTDATE } from "src/app/core/common/helpers/helpers";
import { EndOfDayService } from "../../common/services/endofday.service";
import { IntradayService } from "../../common/services/intraday.service";
import { MarketDataHelpers } from "../../helpers/helpers";
import {
  CurveSearchCriteria,
  CurveSearchCriteriaRics,
} from "../models/search/curve-criteria.model";
import { TransactionCurveService } from "./transaction-curve.service";

@Injectable({
  providedIn: "root",
})
export class RateExportService {
  constructor(
    private _intradayService: IntradayService,
    private _endofdayService: EndOfDayService,
    private _transactionService: TransactionCurveService,
    private datePipe: DatePipe
  ) {}

  protected readonly _dateFormat: string = "yyyyMMddTHHmmss";
  protected formatDate(d: Date): string {
    return this.datePipe.transform(d, this._dateFormat) || "";
  }

  GetFixingsCurvesExport(
    criteria: CurveSearchCriteria,
    filename: string,
    fieldsNameList: string[]
  ) {
    // SnapTime Interval
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);

    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetAllSnapIntraDayDownload(
        {
          rics: [criteria.ChainRic],
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          snapDateStart: this.formatDate(criteria.SnapDateStart),
          snapDateEnd: this.formatDate(criteria.SnapDateEnd),
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfdayDownload(
        {
          rics: [criteria.ChainRic],
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          snapDateStart: this.formatDate(criteria.SnapDateStart),
          snapDateEnd: this.formatDate(criteria.SnapDateEnd),
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);

    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              createdOnEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: this.formatDate(criteria.DssSnapTime),
              createdOnEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              createdOnEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: this.formatDate(criteria.DssSnapTime),
              createdOnEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(moment().toDate()),
              tradeDateEnd: this.formatDate(moment().add(1, "days").toDate()),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      }
    } else {
      // intraday
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              snapTimeStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              snapTimeEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              snapTimeStart: this.formatDate(criteria.DssSnapTime),
              snapTimeEnd: this.formatDate(
                moment(criteria.DssSnapTime).add(1, "days").toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              snapTimeStart: null,
              snapTimeEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._intradayService.GetFirstSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              snapTimeStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              snapTimeEnd: this.formatDate(snapTime.toDate()),
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetLastSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              snapTimeStart: this.formatDate(criteria.DssSnapTime),
              snapTimeEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
            },
            filename
          );
        } else {
          return this._intradayService.GetLastSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              snapTimeStart: null,
              snapTimeEnd: null,
            },
            filename
          );
        }
      }
    }
  }

  GetFixingsCurvesRicsExport(
    criteria: CurveSearchCriteriaRics,
    filename: string,
    fieldsNameList: string[]
  ) {
    // SnapTime Interval
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetAllSnapIntraDayDownload(
        {
          rics: criteria.ChainRic,
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          snapTimeStart: this.formatDate(criteria.SnapDateStart),
          snapTimeSEnd: this.formatDate(criteria.SnapDateEnd),
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfdayDownload(
        {
          rics: criteria.ChainRic,
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          createdOnStart: this.formatDate(criteria.SnapDateStart),
          createdOnEnd: this.formatDate(criteria.SnapDateEnd),
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);

    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              createdOnEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: this.formatDate(criteria.DssSnapTime),
              createdOnEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              createdOnEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: this.formatDate(criteria.DssSnapTime),
              createdOnEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(moment().toDate()),
              tradeDateEnd: this.formatDate(moment().add(1, "days").toDate()),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      }
    } else {
      // intraday
      if (criteria.TradeDate != null || criteria.TradeDateStart) {
        if (snapTime != null) {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              snapTimeStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              snapTimeEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              snapTimeStart: this.formatDate(criteria.DssSnapTime),
              snapTimeEnd: this.formatDate(
                moment(criteria.DssSnapTime).add(1, "days").toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              snapTimeStart: null,
              snapTimeEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._intradayService.GetFirstSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              snapTimeStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              snapTimeEnd: this.formatDate(snapTime.toDate()),
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetLastSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              snapTimeStart: this.formatDate(criteria.DssSnapTime),
              snapTimeEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
            },
            filename
          );
        } else {
          return this._intradayService.GetLastSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              snapTimeStart: null,
              snapTimeEnd: null,
            },
            filename
          );
        }
      }
    }
  }

  GetOtherCurvesExport(
    criteria: CurveSearchCriteria,
    filename: string,
    fieldsNameList: string[]
  ) {
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == "IntraDay" &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);

    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == "EndOfDay" &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetIntraDayByInstrumentDownload(
        {
          rics: [criteria.ChainRic],
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          SnapDateStart: this.formatDate(criteria.SnapDateStart),
          SnapDateEnd: this.formatDate(criteria.SnapDateEnd),
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfdayByInstrumentDownload(
        {
          rics: [criteria.ChainRic],
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          SnapDateStart: this.formatDate(criteria.SnapDateStart),
          SnapDateEnd: this.formatDate(criteria.SnapDateEnd),
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);
    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null || criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              createdOnEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: this.formatDate(criteria.DssSnapTime),
              createdOnEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              createdOnEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: this.formatDate(criteria.DssSnapTime),
              createdOnEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(moment().toDate()),
              tradeDateEnd: this.formatDate(moment().add(1, "days").toDate()),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      }
    } else {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              SnapDateStart: null,
              SnapDateEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              SnapDateStart: this.formatDate(criteria.DssSnapTime),
              SnapDateEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: this.formatDate(
                criteria.TradeDate || criteria.TradeDateStart
              ),
              tradeDateEnd: this.formatDate(
                criteria.TradeDate || criteria.TradeDateEnd
              ),
              SnapDateStart: null,
              SnapDateEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              SnapDateStart: this.formatDate(
                moment(snapTime, "dd-MM-yyyy").toDate()
              ),
              SnapDateEnd: this.formatDate(snapTime.toDate()),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              SnapDateStart: this.formatDate(criteria.DssSnapTime),
              SnapDateEnd: this.formatDate(
                moment(criteria.DssSnapTime)
                  .add(1, "days")
                  .add(-1, "seconds")
                  .toDate()
              ),
              maturityDateStart: null,
              maturityDateEnd: null,
            },
            filename
          );
        } else {
          return this._intradayService.GetLastSnapIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              SnapDateStart: null,
              SnapDateEnd: null,
            },
            filename
          );
        }
      }
    }
  }

  GetTransactionCurvesExport(
    criteria: CurveSearchCriteria,
    filename: string,
    fieldsNameList: string[]
  ) {
    if (criteria.TradeDate != null) {
      return this._transactionService.SearchDownload(
        {
          fieldsNameList,
          tradeDateStart: this.formatDate(criteria.TradeDate),
          tradeDateEnd: this.formatDate(
            moment(criteria.TradeDate)
              .add(23, "hours")
              .add(59, "minutes")
              .add(59, "seconds")
              .toDate()
          ),
          createdOnStart: null,
          createdOnEnd: null,
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    } else if (criteria.CreatedOn != null) {
      return this._transactionService.GetLastCreatedDownload(
        {
          fieldsNameList,
          createdOnStart: this.formatDate(criteria.CreatedOn),
          createdOnEnd: this.formatDate(
            moment(criteria.CreatedOn)
              .add(23, "hours")
              .add(59, "minutes")
              .add(59, "seconds")
              .toDate()
          ),
        },
        filename
      );
    } else if (
      criteria.TradeDateStart != null ||
      criteria.TradeDateEnd != null
    ) {
      return this._transactionService.SearchDownload(
        {
          fieldsNameList,
          tradeDateStart: this.formatDate(criteria.TradeDateStart),
          tradeDateEnd: this.formatDate(criteria.TradeDateEnd),
          createdOnStart: null,
          createdOnEnd: null,
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    }
  }
}
