import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BondValuation } from "../models/bond-valuation.model";

@Injectable({
  providedIn: "root",
})
export class BondValuationService extends ApiService<BondValuation> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("reporting");
  }

  public Count(): Observable<number> {
    return super.count("/BondValuations/count");
  }
  public GetAll(): Observable<BondValuation[]> {
    return super.getAnyList("/BondValuations/");
  }

  public GetById(id: number): Observable<BondValuation> {
    return super.get("/BondValuations/" + id + "/2");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BondValuation[]>> {
    return super.getPagedList(
      "/BondValuations" + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Search(model, pageNumber , pageSize): Observable<HttpResponse<BondValuation[]>> {
    return super.postPagedList("/BondValuations/SearchCriteria", {
      ...model, pageNumber , pageSize
    });
  }

  public Download(obj: any, filename: string) {
    return super.download(
      "/BondValuations/download",
      filename,
      obj
    );
  }
}
