import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import * as Routes from '../../helpers/routes'
import { IntraDay } from '../models/intraday.model';

@Injectable({
  providedIn: 'root'
})
export class IntradayService extends ApiService<IntraDay>{

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.MARKET_API_URL;
  }

  public GetIntraDayByInstrument(
    chainRics: string[],
    tradeDateStart: Date,
    tradeDateEnd: Date,
    SnapDateStart: Date,
    SnapDateEnd: Date,
    maturityDateStart: Date,
    maturityDateEnd: Date,
    pageNo : number,
    pageSize : number
  ): Observable<HttpResponse<IntraDay[]>> {
    let f_tradeDateStart =
      this.datePipe.transform(tradeDateStart, this._dateFormat) || "";
    let f_tradeDateEnd =
      this.datePipe.transform(tradeDateEnd, this._dateFormat) || "";
    let f_snapDateStart =
      this.datePipe.transform(SnapDateStart, this._dateFormat) || "";
    let f_snapDateEnd =
      this.datePipe.transform(SnapDateEnd, this._dateFormat) || "";
    let f_maturityDateStart =
      this.datePipe.transform(maturityDateStart, this._dateFormat) || "";
    let f_maturityDateEnd =
      this.datePipe.transform(maturityDateEnd, this._dateFormat) || "";

    return super.postPagedList(
      Routes.api_intradays_prefix +
        "AllSnapTime/InstrumentId" +
        `?tradeDateStart=${f_tradeDateStart}&tradeDateEnd=${f_tradeDateEnd}&SnapTimeStart=${f_snapDateStart}&SnapTimeEnd=${f_snapDateEnd}&maturityDateStart=${f_maturityDateStart}&maturityDateEnd=${f_maturityDateEnd}&pageNo=${pageNo}&pageSize=${pageSize}`,
      chainRics
    );
  }

  public GetLastSnapIntraDayByInstrument(
    chainRics: string[],
    snapTimeStart: Date,
    snapTimeEnd: Date,
    pageNo : number,
    pageSize : number
  ): Observable<HttpResponse<IntraDay[]>> {
    let f_snapTimeStart =
      this.datePipe.transform(snapTimeStart, this._dateFormat) || "";
    let f_snapTimeEnd =
      this.datePipe.transform(snapTimeEnd, this._dateFormat) || "";

    return super.postPagedList(
      Routes.api_intradays_prefix +
        "LastSnapTime/InstrumentId" +
        `?snapTimeStart=${f_snapTimeStart}&snapTimeEnd=${f_snapTimeEnd}&pageNo=${pageNo}&pageSize=${pageSize}`,
      chainRics
    );
  }

  public GetFirstSnapIntraDayByInstrument(
    chainRics: string[],
    snapTimeStart: Date,
    snapTimeEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let f_snapTimeStart =
      this.datePipe.transform(snapTimeStart, this._dateFormat) || "";
    let f_snapTimeEnd =
      this.datePipe.transform(snapTimeEnd, this._dateFormat) || "";

    return super.postPagedList(
      Routes.api_intradays_prefix +
        "FirstSnapTime/InstrumentId" +
        `?snapTimeStart=${f_snapTimeStart}&snapTimeEnd=${f_snapTimeEnd}&pageNo=${pageNo}&pageSize=${pageSize}`,
      chainRics
    );
  }

  public GetLastSnapIntraDay(
    rics: string[],
    snapTimeStart: Date,
    snapTimeEnd: Date,
    pageNo : number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let params = new HttpParams()
      .append("snapTimeStart", this.formatDate(snapTimeStart))
      .append("snapTimeEnd", this.formatDate(snapTimeEnd))
      .append("pageNo", String(pageNo))
      .append("pageSize", String(pageSize))
      .append("rics[0]", rics[0]);
    return super.getPagedList(
      Routes.api_intradays_prefix + "LastSnapTime",
      params
    );
  }

  public GetFirstSnapIntraDay(
    rics: string[],
    snapTimeStart: Date,
    snapTimeEnd: Date,
    pageNo : number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let params = new HttpParams()
      .append("snapTimeStart", this.formatDate(snapTimeStart))
      .append("snapTimeEnd", this.formatDate(snapTimeEnd))
      .append("pageNo", String(pageNo))
      .append("pageSize", String(pageSize))
      .append("rics[0]", rics[0]);
    return super.getPagedList(
      Routes.api_intradays_prefix + "FirstSnapTime",
      params
    );
  }

  public GetAllSnapIntraDay(
    rics: string[],
    tradeDateStart: Date,
    tradeDateEnd: Date,
    snapTimeStart: Date,
    snapTimeEnd: Date,
    maturityDateStart: Date,
    maturityDateEnd: Date,
    pageNo : number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let params = new HttpParams()
      .append("tradeDateStart", this.formatDate(tradeDateStart))
      .append("tradeDateEnd", this.formatDate(tradeDateEnd))
      .append("snapTimeStart", this.formatDate(snapTimeStart))
      .append("snapTimeEnd", this.formatDate(snapTimeEnd))
      .append("maturityDateStart", this.formatDate(maturityDateStart))
      .append("maturityDateEnd", this.formatDate(maturityDateEnd))
      .append("pageNo", String(pageNo))
      .append("pageSize", String(pageSize))
      .append("rics[0]", rics[0]);
    return super.getPagedList(
      Routes.api_intradays_prefix + "AllSnapTime",
      params
    );
  }

  public GetById(id: number): Observable<IntraDay> {
    return super.get(Routes.api_intradays_prefix + id + "/2");
  }
}
