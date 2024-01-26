import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { TransactionCurveSourceApi } from "../models/curve-source-api.model";
import * as Routes from "../../components/helpers/routes";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class CruveSourceApiService extends ApiService<TransactionCurveSourceApi> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<TransactionCurveSourceApi[]>> {
    return super.getPagedList(
      Routes.api_curve_source_api_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetById(id: number): Observable<TransactionCurveSourceApi> {
    return super.get(Routes.api_curve_source_api_prefix + id);
  }

  public GetAll(): Observable<TransactionCurveSourceApi[]> {
    return super.getAnyList<TransactionCurveSourceApi>(
      Routes.api_curve_source_api_prefix
    );
  }

  public Add(
    model: TransactionCurveSourceApi
  ): Observable<TransactionCurveSourceApi> {
    return super.post(Routes.api_curve_source_api_prefix, model);
  }

  public Edit(
    dssId: number,
    model: TransactionCurveSourceApi
  ): Observable<any> {
    return super.put(Routes.api_curve_source_api_prefix + dssId, model);
  }

  public Delete(dssId: number): Observable<any> {
    return super.delete(Routes.api_curve_source_api_prefix + dssId);
  }
}
