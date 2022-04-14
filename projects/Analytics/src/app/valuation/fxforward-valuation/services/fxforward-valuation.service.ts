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
    //super.loadApiUrlDynamically("cash");
    this.api_url="http://localhost:53589/api/v1/"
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

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<FxForwardValuation[]>> {
    return super.getPagedList(
      "/FxForwardValuations" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }
}
