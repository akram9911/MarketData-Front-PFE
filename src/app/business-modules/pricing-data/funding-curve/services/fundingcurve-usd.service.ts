import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { FundingCurveUSD } from "../models/fundingcurve";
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
export class FundingCurveUSDService extends ApiService<FundingCurveUSD> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<FundingCurveUSD> {
    return super.get(Routes.api_fundingCurveUSD_prefix + id);
  }

  public GetAll(): Observable<FundingCurveUSD[]> {
    return super.getList(Routes.api_fundingCurveUSD_prefix);
  }

  public Add(fundingCurveMAD: FundingCurveUSD): Observable<FundingCurveUSD> {
    return this.post(Routes.api_fundingCurveUSD_prefix, fundingCurveMAD);
  }

  public Update(id: number, fundingCurveMAD: FundingCurveUSD): Observable<any> {
    return this.put(Routes.api_fundingCurveUSD_prefix + id, fundingCurveMAD);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_fundingCurveUSD_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<FundingCurveUSD[]>> {
    return super.getPagedList(
      Routes.api_fundingCurveUSD_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_fundingCurveUSD_prefix + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    criteria: FundingCurveSearchCriteria
  ): Observable<HttpResponse<FundingCurveUSD[]>> {
    return super.getPagedList(
      Routes.api_fundingCurveUSD_prefix +
        CommonRoutes.api_search_suffix +
        "?tradeDateStart=" +
        (this.datePipe.transform(
          criteria.tradeDateStart,
          this._shortDateFormat
        ) || "") +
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
    return super.post(Routes.api_fundingCurveUSD_prefix, {}, params);
  }
}
