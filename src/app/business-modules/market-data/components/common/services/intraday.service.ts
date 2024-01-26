import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../helpers/routes";
import { IntraDay } from "../models/intraday.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class IntradayService extends ApiService<IntraDay> {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetIntraDayByInstrument(
    chainRics: string[],
    tradeDateStart: Date,
    tradeDateEnd: Date,
    SnapDateStart: Date,
    SnapDateEnd: Date,
    maturityDateStart: Date,
    maturityDateEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    const f_tradeDateStart =
      this.datePipe.transform(tradeDateStart, this._dateFormat) || "";
    const f_tradeDateEnd =
      this.datePipe.transform(tradeDateEnd, this._dateFormat) || "";
    const f_snapDateStart =
      this.datePipe.transform(SnapDateStart, this._dateFormat) || "";
    const f_snapDateEnd =
      this.datePipe.transform(SnapDateEnd, this._dateFormat) || "";
    const f_maturityDateStart =
      this.datePipe.transform(maturityDateStart, this._dateFormat) || "";
    const f_maturityDateEnd =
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
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    const f_snapTimeStart =
      this.datePipe.transform(snapTimeStart, this._dateFormat) || "";
    const f_snapTimeEnd =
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
    const f_snapTimeStart =
      this.datePipe.transform(snapTimeStart, this._dateFormat) || "";
    const f_snapTimeEnd =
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
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let params = `?snapTimeStart=${this.formatDate(
      snapTimeStart
    )}&snapTimeEnd=${this.formatDate(snapTimeEnd)}&pageNo=${String(
      pageNo
    )}&pageSize=${String(pageSize)}`;
    rics.forEach((ric, idx) => {
      params += `&rics[${idx}]=${ric}`;
    });
    return super.getPagedList(
      Routes.api_intradays_prefix + "LastSnapTime" + params
    );
  }

  public GetLastSnapIntraDayOne(
    ric: string,
    snapTimeStart: Date,
    snapTimeEnd: Date
  ): Observable<IntraDay> {
    const params = `?snapTimeStart=${this.formatDate(
      snapTimeStart
    )}&snapTimeEnd=${this.formatDate(snapTimeEnd)}&ric=${ric}`;
    return super.get(Routes.api_intradays_prefix + "LastSnapTime" + params);
  }

  public GetFirstSnapIntraDay(
    rics: string[],
    snapTimeStart: Date,
    snapTimeEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let params = `snapTimeStart=${this.formatDate(
      snapTimeStart
    )}&snapTimeEnd=${this.formatDate(
      snapTimeEnd
    )}&pageNo=${pageNo}&pageSize=${pageSize}`;

    rics.forEach((ric, idx) => {
      params += `&rics[${idx}]=${ric}`;
    });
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
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IntraDay[]>> {
    let params = `tradeDateStart=${this.formatDate(
      tradeDateStart
    )}&tradeDateEnd=${this.formatDate(
      tradeDateEnd
    )}&snapTimeStart=${this.formatDate(
      snapTimeStart
    )}&snapTimeEnd=${this.formatDate(
      snapTimeEnd
    )}&maturityDateStart=${this.formatDate(
      maturityDateStart
    )}&maturityDateEnd=${this.formatDate(
      maturityDateEnd
    )}&pageNo=${pageNo}&pageSize=${pageSize}`;

    rics.forEach((ric, idx) => {
      params += `&rics[${idx}]=${ric}`;
    });

    return super.getPagedList(
      Routes.api_intradays_prefix + "AllSnapTime?" + params
    );
  }

  /** Download Methods */
  public GetIntraDayByInstrumentDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_intradays_prefix + "AllSnapTimeDownload/InstrumentId",
      filename,
      obj
    );
  }

  public GetLastSnapIntraDayByInstrumentDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_intradays_prefix + "LastSnapTimeDownload/InstrumentId",
      filename,
      obj
    );
  }

  public GetFirstSnapIntraDayByInstrumentDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_intradays_prefix + "FirstSnapTimeDownload/InstrumentId",
      filename,
      obj
    );
  }

  public GetLastSnapIntraDayDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_intradays_prefix + "LastSnapTimeDownload",
      filename,
      obj
    );
  }

  public GetFirstSnapIntraDayDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_intradays_prefix + "FirstSnapTimeDownload",
      filename,
      obj
    );
  }

  public GetAllSnapIntraDayDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_intradays_prefix + "AllSnapTimeDownload",
      filename,
      obj
    );
  }

  public GetById(id: number): Observable<IntraDay> {
    return super.get(Routes.api_intradays_prefix + id + "/2");
  }

  // Import csv file from bkam website
  UploadTMPBkamCurve(model: any, files): Observable<any> {
    const formData: FormData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append(i.toString(), files[i], files[i].name);
    }
    return super.uploadFiles(
      `${
        Routes.api_intradays_prefix
      }Upload/TmpBkam?tradeDate=${this.datePipe.transform(
        model.TradeDate,
        this._shortDateFormat
      )}&forceUpdate=${model.ForceUpdate}`,
      formData,
      {
        reportProgress: true,
        observe: "events",
      }
    );
  }
}
