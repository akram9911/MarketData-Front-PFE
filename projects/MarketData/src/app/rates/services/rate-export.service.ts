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
    private _transactionService: TransactionCurveService
  ) {}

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
          snapDateStart: criteria.SnapDateStart,
          snapDateEnd: criteria.SnapDateEnd,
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
          snapDateStart: criteria.SnapDateStart,
          snapDateEnd: criteria.SnapDateEnd,
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);

    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              createdOnEnd: snapTime.toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: criteria.DssSnapTime,
              createdOnEnd: moment(criteria.DssSnapTime)
                .add(1, "days")
                .add(-1, "seconds")
                .toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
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
              createdOnStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              createdOnEnd: snapTime.toDate(),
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
              createdOnStart: criteria.DssSnapTime,
              createdOnEnd: moment(criteria.DssSnapTime)
                .add(1, "days")
                .add(-1, "seconds")
                .toDate(),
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
              tradeDateStart: moment().toDate(),
              tradeDateEnd: moment().add(1, "days").toDate(),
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
      if (criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              snapTimeStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              snapTimeEnd: snapTime.toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              snapTimeStart: criteria.DssSnapTime,
              snapTimeEnd: moment(criteria.DssSnapTime).add(1, "days").toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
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
              snapTimeStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              snapTimeEnd: snapTime.toDate(),
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetLastSnapIntraDayDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              snapTimeStart: criteria.DssSnapTime,
              snapTimeEnd: moment(criteria.DssSnapTime)
                .add(1, "days")
                .add(-1, "seconds")
                .toDate(),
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
          snapTimeStart: criteria.SnapDateStart,
          snapTimeSEnd: criteria.SnapDateEnd,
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
          createdOnStart: criteria.SnapDateStart,
          createdOnEnd: criteria.SnapDateEnd,
          maturityDateStart: null,
          maturityDateEnd: null,
        },
        filename
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);

    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              createdOnEnd: snapTime.toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: criteria.DssSnapTime,
              createdOnEnd: moment(criteria.DssSnapTime)
                .add(1, "days")
                .add(-1, "seconds")
                .toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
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
              createdOnStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              createdOnEnd: snapTime.toDate(),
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
              createdOnStart: criteria.DssSnapTime,
              createdOnEnd: moment(criteria.DssSnapTime)
                .add(1, "days")
                .add(-1, "seconds")
                .toDate(),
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
              tradeDateStart: moment().toDate(),
              tradeDateEnd: moment().add(1, "days").toDate(),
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
      if (criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._intradayService.GetAllSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              snapTimeStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              snapTimeEnd: snapTime.toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              snapTimeStart: criteria.DssSnapTime,
              snapTimeEnd: moment(criteria.DssSnapTime).add(1, "days").toDate(),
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
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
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
              snapTimeStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              snapTimeEnd: snapTime.toDate(),
            },
            filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetLastSnapIntraDayDownload(
            {
              rics: criteria.ChainRic,
              fieldsNameList,
              snapTimeStart: criteria.DssSnapTime,
              snapTimeEnd: moment(criteria.DssSnapTime)
                .add(1, "days")
                .add(-1, "seconds")
                .toDate(),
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

  GetOtherCurvesExport(criteria: CurveSearchCriteria,filename : string, fieldsNameList : string[]){
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == "IntraDay" &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);

    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == "EndOfDay" &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);

    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetIntraDayByInstrumentDownload(
        {
          rics : [criteria.ChainRic],
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          SnapDateStart: criteria.SnapDateStart,
          SnapDateEnd: criteria.SnapDateEnd,
          maturityDateStart: null,
          maturityDateEnd: null,
        },filename
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfdayByInstrumentDownload(
        {
          rics : [criteria.ChainRic],
          fieldsNameList,
          tradeDateStart: null,
          tradeDateEnd: null,
          SnapDateStart: criteria.SnapDateStart,
          SnapDateEnd: criteria.SnapDateEnd,
          maturityDateStart: null,
          maturityDateEnd: null,
        },filename
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);
    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics : [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              createdOnEnd: snapTime.toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics : [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: criteria.DssSnapTime,
              createdOnEnd: moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics : [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              createdOnStart: null,
              createdOnEnd:null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics : [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              createdOnEnd:snapTime.toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics : [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              createdOnStart: criteria.DssSnapTime,
              createdOnEnd: moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else {
          return this._endofdayService.GetEndOfdayByInstrumentDownload(
            {
              rics : [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: moment().toDate(),
              tradeDateEnd: moment().add(1, "days").toDate(),
              createdOnStart: null,
              createdOnEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        }
      }
    } else {
      if (criteria.TradeDate != null) {
        if (snapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              SnapDateStart: null,
              SnapDateEnd: snapTime.toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              SnapDateStart: criteria.DssSnapTime,
              SnapDateEnd: moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: criteria.TradeDate,
              tradeDateEnd: criteria.TradeDate,
              SnapDateStart: null,
              SnapDateEnd: null,
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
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
              SnapDateStart: moment(snapTime, "dd-MM-yyyy").toDate(),
              SnapDateEnd: snapTime.toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              tradeDateStart: null,
              tradeDateEnd: null,
              SnapDateStart: criteria.DssSnapTime,
              SnapDateEnd: moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
              maturityDateStart: null,
              maturityDateEnd: null,
            },filename
          );
        } else {
          return this._intradayService.GetLastSnapIntraDayByInstrumentDownload(
            {
              rics: [criteria.ChainRic],
              fieldsNameList,
              SnapDateStart: null,
              SnapDateEnd: null,
            },filename
          );
        }
      }
    }
  }

  GetTransactionCurvesExport(criteria: CurveSearchCriteria,filename : string, fieldsNameList : string[]) {
    if (criteria.TradeDate != null) {
      return this._transactionService.SearchDownload(
        {
          fieldsNameList,
          tradeDateStart : LONGDATE(criteria.TradeDate),
          tradeDateEnd : LONGDATE(moment(criteria.TradeDate)
            .add(23, "hours")
            .add(59, "minutes")
            .add(59, "seconds")
            .toDate()),
          createdOnStart: null,
          createdOnEnd: null,
          maturityDateStart: null,
          maturityDateEnd: null,
        }
        ,filename
      );
    } else if (criteria.CreatedOn != null) {
      return this._transactionService.GetLastCreatedDownload(
        {
          fieldsNameList,
          createdOnStart: LONGDATE(criteria.CreatedOn),
          createdOnEnd: LONGDATE(moment(criteria.CreatedOn)
          .add(23, "hours")
          .add(59, "minutes")
          .add(59, "seconds")
          .toDate()),
        }
        ,filename
      );
    } else if (
      criteria.TradeDateStart != null ||
      criteria.TradeDateEnd != null
    ) {
      return this._transactionService.SearchDownload(
        {
          fieldsNameList,
          tradeDateStart :  LONGDATE(criteria.TradeDateStart),
          tradeDateEnd : LONGDATE(criteria.TradeDateEnd),
          createdOnStart: null,
          createdOnEnd: null,
          maturityDateStart: null,
          maturityDateEnd: null,
        }
        ,filename
      );
    }
  }
}
