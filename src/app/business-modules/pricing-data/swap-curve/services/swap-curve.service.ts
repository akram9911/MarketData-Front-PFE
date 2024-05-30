import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { FundingCurveSWAP } from "../models/swap-curve";
import { EnvService } from "src/app/core/services/settings/env.service";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { FundingCurveSWAPSearchModelDto } from "../models/search/swap-curve-search-criteria.model";

@Injectable({
  providedIn: "root",
})
export class SwapCurveService extends ApiService<FundingCurveSWAP> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<FundingCurveSWAP> {
    return super.get(Routes.api_swapCurvesprefix + id);
  }
  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<FundingCurveSWAP[]>> {
    return super.getPagedList(
      Routes.api_swapCurvesprefix +
      "?pageNo=" +
      pageNo +
      "&pageSize=" +
      pageSize
    );
  }
  public GetAllCurrencies(): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_swapCurvesprefix + CommonRoutes.api_currencies_suffix
    );
  }
  public GetAllCurveNames(): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_swapCurvesprefix + CommonRoutes.api_curvesNames_suffix
    );
  }
  public Search(
    model: FundingCurveSWAPSearchModelDto,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<FundingCurveSWAP[]>> {
    return super.postPagedList(
      Routes.api_swapCurvesprefix +
      CommonRoutes.api_search_suffix +
      "?pageNo=" + pageNo +
      "&pageSize=" + pageSize
      , model
    );
  }
}