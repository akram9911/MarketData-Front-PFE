import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { FxForwardPnlCriteria } from "../models/fx-forward-pnl-criteria.model";
import { FxForwardPnlResult } from "../models/fx-forward-pnl-result.model";

@Injectable({
  providedIn: "root",
})
export class PnlFxForwardService extends ApiService<FxForwardPnlResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  GetFxForwardPnl(
    criteria: FxForwardPnlCriteria
  ): Observable<FxForwardPnlResult> {
    return super.post(
      `/Pnl/FxForward?startDate=${this.datePipe.transform(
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
