import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { IntraDay } from "../../common/models/intraday.model";
import { HttpClient, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../helpers/routes";
import { CurveSearchCriteria, CurveSearchCriteriaRics } from "../models/search/curve-criteria.model";
import { IntradayService } from "../../common/services/intraday.service";
import { EndOfDayService } from "../../common/services/endofday.service";
import { MarketDataHelpers } from "../../helpers/helpers";
import * as moment from "moment";
import { EndOfDay } from "../../common/models/endofday.model";
import { TransactionCurveService } from "./transaction-curve.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RateService extends ApiService<IntraDay> {
  constructor(
private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe,
    private _intradayService: IntradayService,
    private _endofdayService: EndOfDayService,
    private _transactionService: TransactionCurveService,
  ) {
    super(http, datePipe,env);

/*     this.api_url = environment.MARKET_API_URL;
 */  }

  GetFixingsCurves(criteria: CurveSearchCriteria): Observable<any> {
    // SnapTime Interval
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);

    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetAllSnapIntraDay(
        [criteria.ChainRic],
        null,
        null,
        criteria.SnapDateStart,
        criteria.SnapDateEnd,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfday(
        [criteria.ChainRic],
        null,
        null,
        criteria.SnapDateStart,
        criteria.SnapDateEnd,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);

    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfday(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfday(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate|| criteria.TradeDateEnd,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._endofdayService.GetEndOfday(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfday(
            [criteria.ChainRic],
            null,
            null,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfday(
            [criteria.ChainRic],
            null,
            null,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._endofdayService.GetEndOfday(
            [criteria.ChainRic],
            moment().toDate(),
            moment().add(1, "days").toDate(),
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      }
    } else {
      // intraday
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._intradayService.GetAllSnapIntraDay(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetAllSnapIntraDay(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime).add(1, "days").toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._intradayService.GetAllSnapIntraDay(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      } else {
        if (snapTime != null) {
          return this._intradayService.GetFirstSnapIntraDay(
            [criteria.ChainRic],
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetLastSnapIntraDay(
            [criteria.ChainRic],
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._intradayService.GetLastSnapIntraDay(
            [criteria.ChainRic],
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      }
    }
  }

  GetFixingsCurvesRics(criteria: CurveSearchCriteriaRics): Observable<any> {
    // SnapTime Interval
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == criteria.InstrumentTemplate &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);
    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetAllSnapIntraDay(
        criteria.ChainRic,
        null,
        null,
        criteria.SnapDateStart,
        criteria.SnapDateEnd,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfday(
        criteria.ChainRic,
        null,
        null,
        criteria.SnapDateStart,
        criteria.SnapDateEnd,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);

    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfday(
            criteria.ChainRic,
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate|| criteria.TradeDateEnd,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfday(
            criteria.ChainRic,
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._endofdayService.GetEndOfday(
            criteria.ChainRic,
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfday(
            criteria.ChainRic,
            null,
            null,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfday(
            criteria.ChainRic,
            null,
            null,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._endofdayService.GetEndOfday(
            criteria.ChainRic,
            moment().toDate(),
            moment().add(1, "days").toDate(),
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      }
    } else {
      // intraday
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._intradayService.GetAllSnapIntraDay(
            criteria.ChainRic,
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetAllSnapIntraDay(
            criteria.ChainRic,
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime).add(1, "days").toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._intradayService.GetAllSnapIntraDay(
            criteria.ChainRic,
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      } else {
        if (snapTime != null) {
          return this._intradayService.GetFirstSnapIntraDay(
            criteria.ChainRic,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetLastSnapIntraDay(
            criteria.ChainRic,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._intradayService.GetLastSnapIntraDay(
            criteria.ChainRic,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      }
    }
  }

  GetOtherCurves(criteria: CurveSearchCriteria): Observable<any> {
    let isIntraDaySnapTimeInterval =
      criteria.InstrumentTemplate == "IntraDay" &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);

    let isEndOfDaySnapTimeInterval =
      criteria.InstrumentTemplate == "EndOfDay" &&
      (criteria.SnapDateStart != null || criteria.SnapDateEnd != null);



    if (isIntraDaySnapTimeInterval) {
      return this._intradayService.GetIntraDayByInstrument(
        [criteria.ChainRic],
        null,
        null,
        criteria.SnapDateStart,
        criteria.SnapDateEnd,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    } else if (isEndOfDaySnapTimeInterval) {
      return this._endofdayService.GetEndOfdayByInstrument(
        [criteria.ChainRic],
        null,
        null,
        criteria.SnapDateStart,
        criteria.SnapDateEnd,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    }

    let snapTime = MarketDataHelpers.buildSnapTime(criteria);
    if (criteria.InstrumentTemplate == "EndOfDay") {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrument(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrument(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._endofdayService.GetEndOfdayByInstrument(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      } else {
        if (snapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrument(
            [criteria.ChainRic],
            null,
            null,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._endofdayService.GetEndOfdayByInstrument(
            [criteria.ChainRic],
            null,
            null,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._endofdayService.GetEndOfdayByInstrument(
            [criteria.ChainRic],
            moment().toDate(),
            moment().add(1, "days").toDate(),
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      }
    } else {
      if (criteria.TradeDate != null || criteria.TradeDateStart != null) {
        if (snapTime != null) {
          return this._intradayService.GetIntraDayByInstrument(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetIntraDayByInstrument(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._intradayService.GetIntraDayByInstrument(
            [criteria.ChainRic],
            criteria.TradeDate || criteria.TradeDateStart,
            criteria.TradeDate || criteria.TradeDateEnd,
            null,
            null,
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      } else {
        if (snapTime != null) {
          return this._intradayService.GetIntraDayByInstrument(
            [criteria.ChainRic],
            null,
            null,
            moment(snapTime, "dd-MM-yyyy").toDate(),
            snapTime.toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else if (criteria.DssSnapTime != null) {
          return this._intradayService.GetIntraDayByInstrument(
            [criteria.ChainRic],
            null,
            null,
            criteria.DssSnapTime,
            moment(criteria.DssSnapTime)
              .add(1, "days")
              .add(-1, "seconds")
              .toDate(),
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        } else {
          return this._intradayService.GetLastSnapIntraDayByInstrument(
            [criteria.ChainRic],
            null,
            null,
            criteria.pageNo,
            criteria.pageSize
          );
        }
      }
    }
  }

  GetTransactionCurves(criteria: CurveSearchCriteria) {
    if (criteria.TradeDate != null ) {
      return this._transactionService.Search(
        criteria.TradeDate || criteria.TradeDateStart,
        moment(criteria.TradeDate)
          .add(23, "hours")
          .add(59, "minutes")
          .add(59, "seconds")
          .toDate() || criteria.TradeDateEnd,
        null,
        null,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    } else if (criteria.CreatedOn != null) {
      return this._transactionService.GetLastCreated(
        criteria.CreatedOn,
        moment(criteria.CreatedOn)
          .add(23, "hours")
          .add(59, "minutes")
          .add(59, "seconds")
          .toDate(),
        criteria.pageNo,
        criteria.pageSize
      );
    } else if (
      criteria.TradeDateStart != null ||
      criteria.TradeDateEnd != null
    ) {
      return this._transactionService.Search(
        criteria.TradeDateStart,
        criteria.TradeDateEnd,
        null,
        null,
        null,
        null,
        criteria.pageNo,
        criteria.pageSize
      );
    } else{
      return this._transactionService.GetPagedList(criteria.pageNo, criteria.pageSize);
    }
  }
}
