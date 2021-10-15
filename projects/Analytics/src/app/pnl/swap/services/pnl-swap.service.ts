import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { SwapPnlCriteria, SwapPnlResult } from "../models/swap-pnl.model";

@Injectable({
  providedIn: "root",
})
export class PnlSwapService extends ApiService<SwapPnlResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  GetSwapPnl(criteria: SwapPnlCriteria): Observable<SwapPnlResult> {
    return super.post(
      `/Pnl/Swap?startDate=${this.datePipe.transform(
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
