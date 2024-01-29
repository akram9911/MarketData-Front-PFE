import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { IssuerSpread } from "../models/issuer-spread.model";
import * as Routes from "../../components/common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class IssuerSpreadService extends ApiService<IssuerSpread> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<IssuerSpread> {
    return super.get(Routes.api_issuer_spread_prefix + id);
  }

  public GetAll(): Observable<IssuerSpread[]> {
    return super.getList(Routes.api_issuer_spread_prefix);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IssuerSpread[]>> {
    return super.getPagedList(
      Routes.api_issuer_spread_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Add(model: any): Observable<IssuerSpread> {
    return this.post(Routes.api_issuer_spread_prefix, model);
  }

  public Update(id: number, model: any): Observable<any> {
    return this.put(Routes.api_issuer_spread_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_issuer_spread_prefix + id);
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_issuer_spread_prefix + CommonRoutes.api_count_suffix
    );
  }
}
