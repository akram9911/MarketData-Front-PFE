import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../helpers/routes";
import { EndOfDay } from "../models/endofday.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class EndOfDayService extends ApiService<EndOfDay> {
  constructor(protected env: EnvService,protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe,env);
    this.api_url = environment.MARKET_API_URL;
  }

  public GetEndOfdayByInstrument(
    chainRics: string[],
    tradeDateStart: Date,
    tradeDateEnd: Date,
    createdOnStart: Date,
    createdOnEnd: Date,
    maturityDateStart: Date,
    maturityDateEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<EndOfDay[]>> {
    let params = new HttpParams()
      .append("tradeDateStart", this.formatDate(tradeDateStart))
      .append("tradeDateEnd", this.formatDate(tradeDateEnd))
      .append("createdOnStart", this.formatDate(createdOnStart))
      .append("createdOnEnd", this.formatDate(createdOnEnd))
      .append("maturityDateStart", this.formatDate(maturityDateStart))
      .append("maturityDateEnd", this.formatDate(maturityDateEnd))
      .append("pageNo", String(pageNo))
      .append("pageSize", String(pageSize));

    return super.postPagedList(
      Routes.api_endofday_prefix + "AllTime/InstrumentId",
      chainRics,
      params
    );
  }

  public GetEndOfday(
    rics: string[],
    tradeDateStart: Date,
    tradeDateEnd: Date,
    createdOnStart: Date,
    createdOnEnd: Date,
    maturityDateStart: Date,
    maturityDateEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<EndOfDay[]>> {
    let params = new HttpParams()
      .append("tradeDateStart", this.formatDate(tradeDateStart))
      .append("tradeDateEnd", this.formatDate(tradeDateEnd))
      .append("createdOnStart", this.formatDate(createdOnStart))
      .append("createdOnEnd", this.formatDate(createdOnEnd))
      .append("maturityDateStart", this.formatDate(maturityDateStart))
      .append("maturityDateEnd", this.formatDate(maturityDateEnd))
      .append("pageNo", String(pageNo))
      .append("pageSize", String(pageSize))
      .append("rics[0]", rics[0]);

    return super.getPagedList(Routes.api_endofday_prefix + "AllTime", params);
  }

  /*Download methods */
  public GetEndOfdayByInstrumentDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_endofday_prefix + "AllTimeDownload/InstrumentId",
      filename,
      obj
    );
  }

  public GetEndOfdayDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_endofday_prefix + "AllTimeDownload",
      filename,
      obj
    );
  }

  public GetById(id: number): Observable<EndOfDay> {
    return super.get(Routes.api_endofday_prefix + id + "/2");
  }
}
