import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { FundingCurveGBP } from "../models/fundingcurve";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { DatePipe } from "@angular/common";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { environment } from "src/environments/environment";
import { FundingCurveSearchCriteria } from "../models/search/fundingcurve-search-criteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FundingCurveGBPService extends ApiService<FundingCurveGBP> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<FundingCurveGBP> {
    return super.get(Routes.api_fundingCurveGBP_prefix + id);
  }

  public GetAll(): Observable<FundingCurveGBP[]> {
    return super.getList(Routes.api_fundingCurveGBP_prefix);
  }

  public Add(fundingCurveMAD: FundingCurveGBP): Observable<FundingCurveGBP> {
    return this.post(Routes.api_fundingCurveGBP_prefix, fundingCurveMAD);
  }

  public Update(id: number, fundingCurveMAD: FundingCurveGBP): Observable<any> {
    return this.put(Routes.api_fundingCurveGBP_prefix + id, fundingCurveMAD);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_fundingCurveGBP_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<FundingCurveGBP[]>> {
    return super.getPagedList(
      Routes.api_fundingCurveGBP_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_fundingCurveGBP_prefix + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    criteria: FundingCurveSearchCriteria
  ): Observable<HttpResponse<FundingCurveGBP[]>> {
    return super.getPagedList(
      Routes.api_fundingCurveGBP_prefix +
        CommonRoutes.api_search_suffix +
        "?tradeDateStart=" +
       (this.datePipe.transform(
          criteria.tradeDateStart,
          this._shortDateFormat
        ) ||
        "") +
          "&tradeDateEnd=" +
          (criteria.tradeDateEnd != null
            ? this.datePipe.transform(
                criteria.tradeDateEnd,
                this._shortDateFormat
              )
            : this.datePipe.transform(
                criteria.tradeDateStart,
                this._shortDateFormat
              )) ||
        "" +
          (criteria.pageNo != null ? "&pageNo=" + criteria.pageNo : "") +
          (criteria.pageSize != null ? "&pageSize=" + criteria.pageSize : "")
    );
  }

  public GenerateHistory(criteria): Observable<any> {
    const params = new HttpParams()
      .append(
        "tradeDateStart",
        this.datePipe.transform(criteria.tradeDateStart, this._shortDateFormat)
      )
      .append(
        "tradeDateEnd",
        this.datePipe.transform(criteria?.tradeDateEnd, this._shortDateFormat)
      )
      .append("forceUpdate", criteria?.forceUpdate);
    return super.post(Routes.api_fundingCurveGBP_prefix, {}, params);
  }
}
