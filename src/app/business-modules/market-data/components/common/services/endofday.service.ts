import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../helpers/routes";
import { EndOfDay } from "../models/endofday.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class EndOfDayService extends ApiService<EndOfDay> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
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
    const params = new HttpParams()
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
    let params = `tradeDateStart=${this.formatDate(
      tradeDateStart
    )}&tradeDateEnd=${this.formatDate(
      tradeDateEnd
    )}&createdOnStart=${this.formatDate(
      createdOnStart
    )}&createdOnEnd=${this.formatDate(
      createdOnEnd
    )}&maturityDateStart=${this.formatDate(
      maturityDateStart
    )}&maturityDateEnd=${this.formatDate(
      maturityDateEnd
    )}&pageNo=${pageNo}&pageSize=${pageSize}`;

    rics.forEach((ric, idx) => {
      params += `&rics[${idx}]=${ric}`;
    });

    return super.getPagedList(Routes.api_endofday_prefix + "AllTime?" + params);
  }

  public LastCreatedOn(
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
    let params = `tradeDateStart=${this.formatDate(
      tradeDateStart
    )}&tradeDateEnd=${this.formatDate(
      tradeDateEnd
    )}&createdOnStart=${this.formatDate(
      createdOnStart
    )}&createdOnEnd=${this.formatDate(
      createdOnEnd
    )}&maturityDateStart=${this.formatDate(
      maturityDateStart
    )}&maturityDateEnd=${this.formatDate(
      maturityDateEnd
    )}&pageNo=${pageNo}&pageSize=${pageSize}`;

    rics.forEach((ric, idx) => {
      params += `&rics[${idx}]=${ric}`;
    });

    return super.getPagedList(
      Routes.api_endofday_prefix + "LastCreatedOn?" + params
    );
  }

  public LastCreatedOnByInstrument(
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
    const params = new HttpParams()
      .append("tradeDateStart", this.formatDate(tradeDateStart))
      .append("tradeDateEnd", this.formatDate(tradeDateEnd))
      .append("createdOnStart", this.formatDate(createdOnStart))
      .append("createdOnEnd", this.formatDate(createdOnEnd))
      .append("maturityDateStart", this.formatDate(maturityDateStart))
      .append("maturityDateEnd", this.formatDate(maturityDateEnd))
      .append("pageNo", String(pageNo))
      .append("pageSize", String(pageSize));

    return super.postPagedList(
      Routes.api_endofday_prefix + "LastCreatedOn/InstrumentId",
      chainRics,
      params
    );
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

  public LastCreatedOnDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_endofday_prefix + "LastCreatedOnDownload",
      filename,
      obj
    );
  }

  public LastCreatedOnByInstrumentDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_endofday_prefix + "LastCreatedOnDownload/InstrumentId",
      filename,
      obj
    );
  }

  public GetById(id: number): Observable<EndOfDay> {
    return super.get(Routes.api_endofday_prefix + id + "/2");
  }
}
