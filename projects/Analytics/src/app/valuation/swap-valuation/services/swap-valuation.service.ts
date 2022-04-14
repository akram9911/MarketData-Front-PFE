import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { SwapValuation } from "../models/swap-valuation.model";

@Injectable({
  providedIn: "root",
})
export class SwapValuationService extends ApiService<SwapValuation> {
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
    return super.count("/SwapValuations/count");
  }
  public GetAll(): Observable<SwapValuation[]> {
    return super.getAnyList("/SwapValuations/");
  }

  public GetById(id: number): Observable<SwapValuation> {
    return super.get("/SwapValuations/" + id + "/2");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<SwapValuation[]>> {
    return super.getPagedList(
      "/SwapValuations" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }
}
