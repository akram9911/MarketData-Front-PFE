import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Cash } from "../models/cash.model";
import { CashflowFunding } from "../models/cashflow-funding.model";

@Injectable({
  providedIn: "root",
})
export class CashService extends ApiService<Cash> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("cashpnl");
  }

  GetByOperationDate(operationDate): Observable<Cash[]> {
    return this.getAnyList(
      `/cashs?operationDate=${this.datePipe.transform(
        operationDate,
        this._shortDateFormat
      )}`
    );
  }

  GetFundings(operationDate): Observable<CashflowFunding[]> {
    return this.getAnyList(
      `/Cashs/Fundings?operationDate=${this.datePipe.transform(
        operationDate,
        this._shortDateFormat
      )}`
    );
  }

  GetCashflows(operationDate): Observable<Cash[]> {
    return this.getAnyList(
      `/Cashs/CashFlows?operationDate=${this.datePipe.transform(
        operationDate,
        this._shortDateFormat
      )}`
    );
  }

  GetFundingsDetails(operationDate, currency, folder): Observable<Cash[]> {
    return this.getAnyList(
      `/Cashs/Fundings?operationDate=${this.datePipe.transform(
        operationDate,
        this._shortDateFormat
      )}&currency=${currency}&folder=${folder}`
    );
  }
}
