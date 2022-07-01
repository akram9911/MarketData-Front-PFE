import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { FxForwardValuation } from "../models/fxforward-valuation.model";

@Injectable({
  providedIn: "root",
})
export class FxForwardValuationService extends ApiService<FxForwardValuation> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("reporting");
  }

  public Count(): Observable<number> {
    return super.count("/FxForwardValuations/count");
  }
  public GetAll(): Observable<FxForwardValuation[]> {
    return super.getAnyList("/FxForwardValuations/");
  }

  public GetById(id: number): Observable<FxForwardValuation> {
    return super.get("/FxForwardValuations/" + id + "/2");
  }
  //update format like deals

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<FxForwardValuation[]>> {
    return super.getPagedList(
      "/FxForwardValuations" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Search(model, pageNumber , pageSize): Observable<HttpResponse<FxForwardValuation[]>> {
    return super.postPagedList("/FxForwardValuations/SearchCriteria", {
      ...model, pageNumber , pageSize
    });
  }

  public Download(obj: any, filename: string) {
    return super.download(
      "/FxForwardValuations/download",
      filename,
      obj
    );
  }
}
