import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { BondPnlCriteria, BondPnlResult } from '../models/bond-pnl.model';

@Injectable({
  providedIn: 'root'
})
export class PnlBondService extends ApiService<BondPnlResult>{

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  GetBondPnl(criteria: BondPnlCriteria): Observable<BondPnlResult> {
    return super.post(
      `/Pnl/Bond?startDate=${this.datePipe.transform(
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
