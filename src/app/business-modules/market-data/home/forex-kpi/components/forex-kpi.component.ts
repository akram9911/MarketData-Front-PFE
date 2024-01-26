import { IntraDay } from "../../../components/common/models/intraday.model";
import { RateService } from "src/app/business-modules/market-data/rates/services/rate.service";
import { Component, Input, OnInit } from "@angular/core";
import { CurveSearchCriteria } from "../../../rates/models/search/curve-criteria.model";
import { IntradayService } from "../../../components/common/services/intraday.service";

@Component({
  selector: "app-forex-kpi",
  templateUrl: "./forex-kpi.component.html",
  styleUrls: ["./forex-kpi.component.scss"],
})
export class ForexKpiComponent implements OnInit {
  @Input() ric: string;
  criteria: CurveSearchCriteria;
  result: IntraDay;
  variance = 0.0;
  errors;
  loading = false;

  constructor(private intradayService: IntradayService) {}

  ngOnInit(): void {
    this.criteria = new CurveSearchCriteria();
    this.getData();
  }

  getData() {
    this.loading = true;
    if (this.ric != null) {
      this.criteria.ChainRic = [this.ric];
      this.criteria.InstrumentTemplate = "IntraDay";
      this.criteria.pageNo = 1;
      this.criteria.pageSize = 1;
      this.intradayService
        .GetLastSnapIntraDayOne(this.criteria.ChainRic[0], null, null)
        .subscribe(
          (res) => {
            this.result = res;
            this.variance =
              (this.result.MidPrice - this.result.PreviousClosePrice) /
              this.result.PreviousClosePrice;
            this.loading = false;
          },
          (err) => {
            this.errors = err;
            this.loading = false;
          }
        );
    }
  }
}
