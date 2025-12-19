import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "../../../../core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Dividende } from "../models/dividende.model";
import { DividendeDto } from "../models/search/dividende-dto.model";
import { DividendeSearchCriteria } from "../models/search/dividende-search-criteria.model";
import { DividendeTermSheet } from "../models/dividende-term-sheet.model";

@Injectable({
  providedIn: "root",
})
export class DividendeService extends ApiService<Dividende> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Dividende[]>> {
    return super.getPagedList(
      Routes.api_dividende_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_dividende_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<Dividende> {
    return super.get(Routes.api_dividende_prefix + id + "/2");
  }

  public Add(model: DividendeDto): Observable<Dividende> {
    return super.post(Routes.api_dividende_prefix, model);
  }

  public Edit(model: DividendeDto, id: number): Observable<any> {
    return super.put(Routes.api_dividende_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_dividende_prefix + id);
  }
  public Search(
    model: DividendeSearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Dividende[]>> {
    return super.postPagedList(
      Routes.api_dividende_prefix +
        CommonRoutes.api_search_suffix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize,
      model
    );
  }

  public getTermsheets(id: number): Observable<DividendeTermSheet[]> {
    return super.getAnyList<DividendeTermSheet>(
      Routes.api_dividende_prefix + id + "/Termsheets"
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_dividende_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }

  public validateStatus(id: number): Observable<any> {
    return super.post(Routes.api_dividende_prefix+CommonRoutes.api_validate_suffix + id);
  }
  public CancelStatus(motif: string,id: number): Observable<any> {
    console.log(motif); console.log(id);
    return super.post(Routes.api_dividende_prefix+CommonRoutes.api_cancel_suffix + id,motif);
  }
}
