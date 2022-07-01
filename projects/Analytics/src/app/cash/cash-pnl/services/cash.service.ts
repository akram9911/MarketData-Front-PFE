import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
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
    super.loadApiUrlDynamically("reporting");
  }

  GetByOperationDate(operationDate): Observable<Cash[]> {
    return this.getAnyList(
      `/cashs?operationDate=${this.datePipe.transform(
        operationDate,
        this._shortDateFormat
      )}`
    );
  }

  GetCashflows(criteria): Observable<HttpResponse<Cash[]>> {
    return this.postPagedList(
      `/Cashs/CashFlows`, criteria
    );
  }
  GetFundings(criteria): Observable<HttpResponse<CashflowFunding[]>> {
    return this.postPagedList(
      `/Cashs/Fundings`, criteria
    );
  }
  GetFundingDetails(criteria): Observable<HttpResponse<Cash[]>> {
    return this.postPagedList(
      `/Cashs/Fundings/details`, criteria
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      "/Cashs/download",
      filename,
      obj
    );
  }
}
