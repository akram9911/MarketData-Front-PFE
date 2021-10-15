import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { SwapPnlCriteria, SwapPnlResult } from '../../swap/models/swap-pnl.model';
import { EquityPnlCriteria, EquityPnlResult } from '../models/equity-pnl.model';

@Injectable({
  providedIn: 'root'
})
export class PnlEquityService extends ApiService<EquityPnlResult>{

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  GetEquityPnl(criteria: EquityPnlCriteria): Observable<EquityPnlResult> {
    return super.post(
      `/Pnl/Equity?startDate=${this.datePipe.transform(
        criteria.StartDate,
        this._dateFormat
      )}&endDate=${this.datePipe.transform(
        criteria.EndDate,
        this._dateFormat
      )}`,
      criteria
    );
  }
}
