import { Injectable } from "@angular/core";
import { FXForward } from "../models/fxforward.model";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { environment } from "src/environments/environment";
import { FxForwardSearchCriteria } from "../models/search/fxforward-search-criteria.model";
import { Currency } from "../../components/common/enums/currency.enum";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FxforwardService extends ApiService<FXForward> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<FXForward> {
    return super.get(Routes.api_fxforward_prefix + id);
  }

  public GetAll(): Observable<FXForward[]> {
    return super.getList(Routes.api_fxforward_prefix);
  }

  public Add(fxforward: FXForward): Observable<FXForward> {
    return this.post(Routes.api_fxforward_prefix, fxforward);
  }

  public Update(id: number, fxforward: FXForward): Observable<any> {
    return this.put(Routes.api_fxforward_prefix + id, fxforward);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_fxforward_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number,
    ccy1: Currency,
    ccy2: Currency
  ): Observable<HttpResponse<FXForward[]>> {
    return super.getPagedList(
      Routes.api_fxforward_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize +
        "&ccy1=" +
        ccy1 +
        "&ccy2=" +
        ccy2
    );
  }

  public SearchCurrency(
    criteria: FxForwardSearchCriteria
  ): Observable<HttpResponse<FXForward[]>> {
    return super.getPagedList(
      Routes.api_fxforward_prefix +
        CommonRoutes.api_search_suffix +
        "?tradeDateStart=" +
        (criteria.tradeDateStart != null
          ? this.transform(
              new Date(criteria.tradeDateStart || ""),
              this._shortDateFormat
            )
          : "") +
        "&tradeDateEnd=" +
        (criteria.tradeDateEnd != null
          ? this.transform(
              new Date(criteria.tradeDateEnd || ""),
              this._shortDateFormat
            )
          : criteria.tradeDateStart != null
          ? this.transform(
              new Date(criteria.tradeDateStart || ""),
              this._shortDateFormat
            )
          : "") +
        "&ccy1=" +
        criteria.ccy1.toString() +
        "&ccy2=" +
        criteria.ccy2.toString() +
        "&maturityDateStart=" +
        (criteria.maturityDateStart != null
          ? this.transform(
              new Date(criteria.maturityDateStart || ""),
              this._shortDateFormat
            )
          : "") +
        "&maturityDateEnd=" +
        (criteria.maturityDateEnd != null
          ? this.transform(
              new Date(criteria.maturityDateEnd || ""),
              this._shortDateFormat
            )
          : criteria.maturityDateStart != null
          ? this.transform(
              new Date(criteria.maturityDateStart || ""),
              this._shortDateFormat
            )
          : "") +
        (criteria.pageNo != null ? "&pageNo=" + criteria.pageNo : "") +
        (criteria.pageSize != null ? "&pageSize=" + criteria.pageSize : "")
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_fxforward_prefix + CommonRoutes.api_count_suffix
    );
  }

  public transform(date: Date, format: string): string {
    if (date == null) { return ""; }
    return this.datePipe.transform(date, this._shortDateFormat);
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_fxforward_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
