import { DatePipe } from '@angular/common';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { ZeroCoupon } from '../models/zero-coupon.model';
import * as Routes from '../../components/common/routes';
import * as CommonRoutes from 'src/app/core/common/routes';


@Injectable({
  providedIn: 'root'
})
export class ZeroCouponService extends ApiService<ZeroCoupon> {

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<ZeroCoupon> {
    return super.get(Routes.api_zeroCoupon_prefix + id);
  }

  public GetAll(): Observable<ZeroCoupon[]> {
    return super.getList(Routes.api_zeroCoupon_prefix);
  }

  public Add(model: ZeroCoupon): Observable<ZeroCoupon> {
    return this.post(Routes.api_zeroCoupon_prefix, model);
  }

  public Update(id: number, model: ZeroCoupon): Observable<any> {
    return this.put(Routes.api_zeroCoupon_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_zeroCoupon_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<ZeroCoupon[]>> {
    return super.getPagedList(
      Routes.api_zeroCoupon_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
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
    return super.post(Routes.api_zeroCoupon_prefix, {}, params);
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_zeroCoupon_prefix + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    tradeDateStart: string,
    tradeDateEnd: string,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<ZeroCoupon[]>> {
    return super.getPagedList(
      Routes.api_zeroCoupon_prefix +
        CommonRoutes.api_search_suffix +
        "?tradeDateStart=" +
        this.datePipe.transform(tradeDateStart, this._shortDateFormat) +
        "&tradeDateEnd=" +
        this.datePipe.transform(tradeDateEnd, this._shortDateFormat) +
        "&pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_zeroCoupon_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }


}
