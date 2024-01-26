import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { TransactionCurve } from "../models/transactional-curve.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../components/helpers/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { CurveSearchCriteria } from "../models/search/curve-criteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class TransactionCurveService extends ApiService<TransactionCurve> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<TransactionCurve[]>> {
    return super.getPagedList(
      Routes.api_transaction_curve_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetAll(): Observable<TransactionCurve[]> {
    return super.getAnyList(Routes.api_transaction_curve_prefix);
  }

  public GetById(id: number): Observable<TransactionCurve> {
    return super.get(Routes.api_transaction_curve_prefix + id + "/2");
  }

  public Search(
    tradeDateStart: Date,
    tradeDateEnd: Date,
    createdOnStart: Date,
    createdOnEnd: Date,
    maturityDateStart: Date,
    maturityDateEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<TransactionCurve[]>> {
    return super.getPagedList(
      Routes.api_transaction_curve_prefix +
        CommonRoutes.api_search_suffix +
        `?tradeDateStart=${this.formatDate(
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
        )}&pageNo=${pageNo}&pageSize=${pageSize}`
    );
  }
  public GetFirstCreated(
    createdOnStart: Date,
    createdOnEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<TransactionCurve[]>> {
    return super.getPagedList(
      Routes.api_transaction_curve_prefix +
        `FirstCreatedOn?createdOnStart=${this.formatDate(
          createdOnStart
        )}&createdOnEnd=${this.formatDate(
          createdOnEnd
        )}&pageNo=${pageNo}&pageSize=${pageSize}`
    );
  }

  public GetLastCreated(
    createdOnStart: Date,
    createdOnEnd: Date,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<TransactionCurve[]>> {
    return super.getPagedList(
      Routes.api_transaction_curve_prefix +
        `LastCreatedOn?createdOnStart=${this.formatDate(
          createdOnStart
        )}&createdOnEnd=${this.formatDate(
          createdOnEnd
        )}&pageNo=${pageNo}&pageSize=${pageSize}`
    );
  }

  public SearchDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_transaction_curve_prefix + "Download",
      filename,
      obj
    );
  }

  public GetFirstCreatedDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_transaction_curve_prefix + "FirstCreatedOnDownload",
      filename,
      obj
    );
  }

  public GetLastCreatedDownload(obj: any, filename: string) {
    return super.download(
      Routes.api_transaction_curve_prefix + "LastCreatedOnDownload",
      filename,
      obj
    );
  }

  // Import csv file from bkam website
  UploadTransactionCurve(model: any, files): Observable<any> {
    const formData: FormData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append(i.toString(), files[i], files[i].name);
    }
    return super.uploadFiles(
      `${
        Routes.api_transaction_curve_prefix
      }Upload?tradeDate=${this.datePipe.transform(
        model.TradeDate,
        this._shortDateFormat
      )}&tradeDateBkam=${this.datePipe.transform(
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
