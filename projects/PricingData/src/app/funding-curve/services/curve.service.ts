import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Observable } from "rxjs";
import { Curve } from "../models/fundingcurve";
import { FundingCurveSearchCriteria } from "../models/search/fundingcurve-search-criteria.model";

@Injectable({
  providedIn: "root",
})
export class CurveService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public Search(criteria): Observable<HttpResponse<Curve[]>> {
    console.log(criteria);
    return super.getPagedList(
      `/Curve/Search?currency=${
        criteria.currency
      }&tradeDateStart=${this.datePipe.transform(
        criteria.tradeDateStart,
        this._shortDateFormat
      )}&tradeDateEnd=${this.datePipe.transform(
        criteria.tradeDateEnd,
        this._shortDateFormat
      )}&pageNo=${criteria.pageNo}&pageSize=${criteria.pageSize}`
    );
  }

  public GetPagedList(criteria: any): Observable<HttpResponse<Curve[]>> {
    return super.getPagedList(
      `/Curve/?currency=${criteria.currency}&pageNo=${criteria.pageNo}&pageSize=${criteria.pageSize}`
    );
  }
  public GetAllByCurrency(criteria: any): Observable<Curve[]> {
    return super.getAnyList(
      `/Curve?currency=${
        criteria.currency
      }&tradeDateStart=${this.datePipe.transform(
        criteria.tradeDateStart,
        this._shortDateFormat
      )}&tradeDateEnd=${this.datePipe.transform(
        criteria.tradeDateEnd,
        this._shortDateFormat
      )}`
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_curve_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
