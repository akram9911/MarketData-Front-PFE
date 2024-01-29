import { Injectable } from "@angular/core";
import { BAMCurve } from "../models/bamcurve.model";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../common/routes";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BAMCurveService extends ApiService<BAMCurve> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<BAMCurve> {
    return super.get(Routes.api_bamCurves_prefix + id);
  }

  public GetAll(): Observable<BAMCurve[]> {
    return super.getList(Routes.api_bamCurves_prefix);
  }

  public Add(fundingCurveMAD: BAMCurve): Observable<BAMCurve> {
    return this.post(Routes.api_bamCurves_prefix, fundingCurveMAD);
  }

  public Update(id: number, bamCurve: BAMCurve): Observable<any> {
    return this.put(Routes.api_bamCurves_prefix + id, bamCurve);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_bamCurves_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BAMCurve[]>> {
    return super.getPagedList(
      Routes.api_bamCurves_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_bamCurves_prefix + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    tradeDateStart: string,
    tradeDateEnd: string,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BAMCurve[]>> {
    return super.getPagedList(
      Routes.api_bamCurves_prefix +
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
    return super.post(Routes.api_bamCurves_prefix, {}, params);
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_bamCurves_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
