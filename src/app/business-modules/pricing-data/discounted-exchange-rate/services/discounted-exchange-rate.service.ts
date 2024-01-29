import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { DiscountedExchangeRate } from "../models/discounted-exchange-rate.model";
import * as Routes from "../../components/common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { Observable } from "rxjs";
import { EnvService } from "src/app/core/services/settings/env.service";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Currency } from "../../components/common/enums/currency.enum";

@Injectable({
  providedIn: "root",
})
export class DiscountedExchangeRateService extends ApiService<DiscountedExchangeRate> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<DiscountedExchangeRate> {
    return super.get(Routes.api_discounted_exchange_rates_prefix + id);
  }

  public GetAll(): Observable<DiscountedExchangeRate[]> {
    return super.getList(Routes.api_discounted_exchange_rates_prefix);
  }

  public Add(
    model: DiscountedExchangeRate
  ): Observable<DiscountedExchangeRate> {
    return this.post(
      Routes.api_discounted_exchange_rates_prefix,
      DiscountedExchangeRate
    );
  }

  public Update(
    id: number,
    DiscountedExchangeRate: DiscountedExchangeRate
  ): Observable<any> {
    return this.put(
      Routes.api_discounted_exchange_rates_prefix + id,
      DiscountedExchangeRate
    );
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_discounted_exchange_rates_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number,
    ccy1: Currency,
    ccy2: Currency
  ): Observable<HttpResponse<DiscountedExchangeRate[]>> {
    return super.getPagedList(
      Routes.api_discounted_exchange_rates_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize +
        "&currency1=" +
        ccy1 +
        "&currency2=" +
        ccy2
    );
  }

  public Search(
    criteria: any
  ): Observable<HttpResponse<DiscountedExchangeRate[]>> {
    console.log(criteria);
    return super.getPagedList(
      Routes.api_discounted_exchange_rates_prefix +
        "?currency1=" +
        criteria.Currency1.toString() +
        "&currency2=" +
        criteria.Currency2.toString() +
        (criteria.TradeDateStart != null
          ? "&tradeDateStart=" +
            this.transform(
              new Date(criteria.TradeDateStart || ""),
              this._shortDateFormat
            )
          : "") +
        (criteria.TradeDateEnd != null
          ? "&tradeDateEnd=" +
            this.transform(
              new Date(criteria.TradeDateEnd || ""),
              this._shortDateFormat
            )
          : criteria.TradeDateStart != null
          ? this.transform(
              new Date(criteria.TradeDateStart || ""),
              this._shortDateFormat
            )
          : "") +
        (criteria.pageNo != null && criteria.TradeDateStart === null
          ? "&pageNo=" + criteria.pageNo
          : "") +
        (criteria.pageSize != null && criteria.TradeDateStart === null
          ? "&pageSize=" + criteria.pageSize
          : "")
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
      .append("currency1", criteria?.currency1)
      .append("currency2", criteria?.currency2)
      .append("forceUpdate", criteria?.forceUpdate);
    return super.post(Routes.api_discounted_exchange_rates_prefix, {}, params);
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_discounted_exchange_rates_prefix +
        CommonRoutes.api_count_suffix
    );
  }

  public transform(date: Date, format: string): string {
    if (date == null) {
      return "";
    }
    return this.datePipe.transform(date, this._shortDateFormat);
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_discounted_exchange_rates_prefix +
        CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
