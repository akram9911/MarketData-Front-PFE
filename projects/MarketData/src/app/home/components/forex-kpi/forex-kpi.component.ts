import { IntraDay } from "./../../../common/models/intraday.model";
import { RateService } from "projects/MarketData/src/app/rates/services/rate.service";
import { Component, Input, OnInit } from "@angular/core";
import { CurveSearchCriteria } from "../../../rates/models/search/curve-criteria.model";

@Component({
  selector: "app-forex-kpi",
  templateUrl: "./forex-kpi.component.html",
  styleUrls: ["./forex-kpi.component.scss"],
})
export class ForexKpiComponent implements OnInit {
  @Input() ric: string;
  criteria: CurveSearchCriteria;
  result: IntraDay;
  variance = 0.00
  errors;
  loading = false

  constructor(private _rateService: RateService) {}

  ngOnInit(): void {
    this.criteria = new CurveSearchCriteria();
    this.getData();
  }

  getData() {
    this.loading = true
    if (this.ric != null) {
      this.criteria.ChainRic = [this.ric]
      this.criteria.InstrumentTemplate = "IntraDay";
      this.criteria.pageNo = 1;
      this.criteria.pageSize = 1;
      this._rateService.GetFixingsCurves(this.criteria).subscribe(
        (res) => {
          this.result = res.body[0];
          this.variance = (this.result.MidPrice - this.result.PreviousClosePrice)/ this.result.PreviousClosePrice
          this.loading = false
        },
        (err) => {
          this.errors = err;
          this.loading = false
        }
      );
    }
  }
}
