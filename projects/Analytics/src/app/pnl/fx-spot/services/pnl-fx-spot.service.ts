import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { FxSpotPnlCriteria } from '../models/pnl-fxspot-criteria.model';
import { FxSpotPnlResult } from '../models/pnl-fxspot-result.model';

@Injectable({
  providedIn: 'root'
})
export class PnlFxSpotService extends ApiService<FxSpotPnlResult> {

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  GetFxSpotPnl(
    criteria: FxSpotPnlCriteria
  ): Observable<FxSpotPnlResult> {
    return super.post(
      `/Pnl/FxSpot?startDate=${this.datePipe.transform(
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
