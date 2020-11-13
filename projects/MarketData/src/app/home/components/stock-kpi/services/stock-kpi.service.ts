import { Observable, of } from "rxjs";
import { Injectable } from "@angular/core";
import { RateService } from "projects/MarketData/src/app/rates/services/rate.service";
import { CurveSearchCriteriaRics } from "projects/MarketData/src/app/rates/models/search/curve-criteria.model";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class StockKpiService {
  constructor(private rateService: RateService) {}

  GetKpis(rics: string[]): Observable<StockKPIResult> {
    const criteria = new CurveSearchCriteriaRics();
    criteria.ChainRic = rics;
    criteria.pageNo = 1;
    criteria.pageSize = rics.length + 1;
    criteria.InstrumentTemplate = "IntraDay";
    const result: StockKPI[] = [];
    return this.rateService.GetFixingsCurvesRics(criteria).pipe(
      map((res) => {
        res.body.forEach((element) => {
          if (
            element != null &&
            (element.MidPrice || (element.AskPrice && element.BidPrice))
          ) {
            result.push({
              Description: element.SecurityDescription,
              Price:
                element.MidPrice || (element.AskPrice + element.BidPrice) / 2,
              Diff:
                (element.MidPrice ||
                  (element.AskPrice + element.BidPrice) / 2) -
                element.PreviousClosePrice,
              DiffPercent:
                (((element.MidPrice ||
                  (element.AskPrice + element.BidPrice) / 2) -
                  element.PreviousClosePrice) /
                  element.PreviousClosePrice) *
                100,
              Org: element,
            });
          }
        });
        const stockResults: StockKPIResult = new StockKPIResult();
        result.sort((a, b) => (a.DiffPercent < b.DiffPercent ? 1 : -1));
        stockResults.Highs = result.slice(0, 5);
        result.sort((a, b) => (a.DiffPercent > b.DiffPercent ? 1 : -1));
        stockResults.Lows = result.slice(0, 5);
        return stockResults;
      })
    );
  }
}

export class StockKPI {
  Description: string;
  Price: number;
  Diff: number;
  DiffPercent: number;
  Org: any;
}
export class StockKPIResult {
  Highs: StockKPI[];
  Lows: StockKPI[];
}
