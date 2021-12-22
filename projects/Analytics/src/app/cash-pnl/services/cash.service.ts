import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Cash } from "../models/cash.model";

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
      `cashs/${this.datePipe.transform(operationDate, this._shortDateFormat)}`
    );
  }
}
