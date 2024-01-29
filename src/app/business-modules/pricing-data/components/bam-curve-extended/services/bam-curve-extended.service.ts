import { DatePipe } from '@angular/common';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { BamCurveExtended } from '../models/bam-curve-extended.model';
import * as Routes from '../../../common/routes';
import * as CommonRoutes from 'src/app/core/common/routes';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BamCurveExtendedService extends ApiService<BamCurveExtended>{

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<BamCurveExtended> {
    return super.get(Routes.api_bamCurveExtended_prefix + id);
  }

  public GetAll(): Observable<BamCurveExtended[]> {
    return super.getList(Routes.api_bamCurveExtended_prefix);
  }

  public Add(model: BamCurveExtended): Observable<BamCurveExtended> {
    return this.post(Routes.api_bamCurveExtended_prefix, model);
  }

  public Update(id: number, model: BamCurveExtended): Observable<any> {
    return this.put(Routes.api_bamCurveExtended_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_bamCurveExtended_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BamCurveExtended[]>> {
    return super.getPagedList(
      Routes.api_bamCurveExtended_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_bamCurveExtended_prefix + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    tradeDateStart: string,
    tradeDateEnd: string,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BamCurveExtended[]>> {
    return super.getPagedList(
      Routes.api_bamCurveExtended_prefix +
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
    return super.post(Routes.api_bamCurveExtended_prefix, {}, params);
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_bamCurveExtended_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }

}
