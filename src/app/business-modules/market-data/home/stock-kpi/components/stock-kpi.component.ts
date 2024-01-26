import { StockKpiService } from "../services/stock-kpi.service";
import { Component, Input, OnInit } from "@angular/core";
import { forkJoin, Observable, of } from "rxjs";
import { EndOfDay } from "../../../components/common/models/endofday.model";
import { EquityConfigurationService } from "../../../components/configuration/services/equity/equity-configuration.service";
import {
  CurveSearchCriteria,
  CurveSearchCriteriaRics,
} from "../../../rates/models/search/curve-criteria.model";
import { RateService } from "../../../rates/services/rate.service";

@Component({
  selector: "stock-kpi",
  templateUrl: "./stock-kpi.component.html",
  styleUrls: ["./stock-kpi.component.scss"],
})
export class StockKpiComponent implements OnInit {
  result: any[] = [];
  errors;
  rics;

  lows: any[] = [];
  highs: any[] = [];

  loading = false;

  constructor(
    private rateService: RateService,
    private equityService: EquityConfigurationService,
    private stockKpiService: StockKpiService
  ) {}

  ngOnInit(): void {
    this.getRics();
  }

  getRics() {
    this.loading = true;
    this.equityService.GetAll().subscribe(
      (res) => {
        this.rics = res.filter((x) => x.Type == "Stock");
        this.stockKpiService
          .GetKpis(res.filter((x) => x.Type == "Stock").map((x) => x.Ric))
          .subscribe((res) => {
            this.highs = res.Highs;
            this.lows = res.Lows;
            this.loading = false;
          });
      },
      (err) => {}
    );
  }

  getStockKpis() {
    this.loading = true;
    const obs: Observable<any>[] = [];
    this.rics.map((x) => {
      const criteria = new CurveSearchCriteria();
      criteria.ChainRic = x.Ric;
      criteria.pageNo = 1;
      criteria.pageSize = 1;
      criteria.InstrumentTemplate = "IntraDay";
      obs.push(this.rateService.GetFixingsCurves(criteria));
    });

    forkJoin(obs).subscribe(
      (res) => {
        this.result = [];
        res.forEach((x) => {
          if (
            x.body != null &&
            (x.body[0].MidPrice || (x.body[0].AskPrice && x.body[0].BidPrice))
          ) {
            this.result.push({
              Description: x.body[0].SecurityDescription,
              Price:
                x.body[0].MidPrice ||
                (x.body[0].AskPrice + x.body[0].BidPrice) / 2,
              Difference:
                (x.body[0].MidPrice ||
                  (x.body[0].AskPrice + x.body[0].BidPrice) / 2) -
                x.body[0].PreviousClosePrice,
              DifferencePercentage:
                (((x.body[0].MidPrice ||
                  (x.body[0].AskPrice + x.body[0].BidPrice) / 2) -
                  x.body[0].PreviousClosePrice) /
                  x.body[0].PreviousClosePrice) *
                100,
              org: x.body[0],
            });
          }
        });
        this.result.sort((a, b) =>
          a.DifferencePercentage < b.DifferencePercentage ? 1 : -1
        );

        this.highs = this.result.slice(0, 5);
        this.result.sort((a, b) =>
          a.DifferencePercentage > b.DifferencePercentage ? 1 : -1
        );
        this.lows = this.result.slice(0, 5);
        this.loading = false;
      },
      (err) => {
        this.loading = false;
      }
    );
  }
}
