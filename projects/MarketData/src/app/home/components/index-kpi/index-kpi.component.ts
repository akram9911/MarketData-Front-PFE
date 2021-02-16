import { Component, Input, OnInit } from '@angular/core';
import { EndOfDay } from '../../../common/models/endofday.model';
import { CurveSearchCriteria } from '../../../rates/models/search/curve-criteria.model';
import { RateService } from '../../../rates/services/rate.service';

@Component({
  selector: 'index-kpi',
  templateUrl: './index-kpi.component.html',
  styleUrls: ['./index-kpi.component.scss']
})
export class IndexKpiComponent implements OnInit {

  @Input() ric: string;

  result : EndOfDay;
  errors


  constructor(private rateService: RateService) { }

  ngOnInit(): void {
    this.getIndexKpis();
  }


  getIndexKpis(){
    const criteria = new CurveSearchCriteria();
    criteria.ChainRic = [this.ric];
    criteria.TradeDate = new Date();
    criteria.pageNo = 1; criteria.pageSize = 1;
    criteria.InstrumentTemplate = "EndOfDay";
    this.rateService
      .GetFixingsCurves(criteria)
      .subscribe(
        (response) => {
          this.result = response.body[0];
        },
        (err) => {
          if(err.Message === "No element found"){
            criteria.TradeDate = null;
            criteria.InstrumentTemplate = "IntraDay";
            this.rateService
            .GetFixingsCurves(criteria)
            .subscribe(
              (response) => {

                this.result = response.body[0];
              },
              (err) => {
                this.errors = err;
              }
            );
          }
          this.errors = err;
        }
      );
  }

}
