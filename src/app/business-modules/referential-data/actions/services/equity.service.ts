import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Equity } from "../models/equity.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "../../../../core/common/routes";
import { EquitySearchCriteria } from "../models/search/equity-search-criteria.model";
import { EquityDto } from "../models/search/equity-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";
import { EquityTermSheet } from "../models/equity-term-sheet.model";

@Injectable({
  providedIn: "root",
})
export class EquityService extends ApiService<Equity> {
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
  ): Observable<HttpResponse<Equity[]>> {
    return super.getPagedList(
      Routes.api_equities_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_equities_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<Equity> {
    return super.get(Routes.api_equities_prefix + id + "/2");
  }

  public Search(
    model: EquitySearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Equity[]>> {
    return super.postPagedList(
      Routes.api_equities_prefix +
        CommonRoutes.api_search_suffix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize,
      model
    );
  }

  public getTermsheets(id: number): Observable<EquityTermSheet[]> {
    return super.getAnyList<EquityTermSheet>(
      Routes.api_equities_prefix + id + "/Termsheets"
    );
  }

  public Add(model: EquityDto): Observable<Equity> {
    return super.post(Routes.api_equities_prefix, model);
  }

  public Edit(model: EquityDto, id: number): Observable<Equity> {
    return super.put(Routes.api_equities_prefix + id, model);
  }

  public Delete(id: number): Observable<Equity> {
    return super.delete(Routes.api_equities_prefix + id);
  }

  public AutoCompleteISIN(query: string): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_equities_prefix + "AutoComplete?isin=" + query
    );
  }

  public AutoCompleteISINWithIds(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_equities_prefix + "AutoCompleteWithIds?isin=" + query
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_equities_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }

  public validateStatus(id: number): Observable<any> {
    return super.post(Routes.api_equities_prefix+CommonRoutes.api_validate_suffix + id);
  }
  public pendingStatus(id: number): Observable<any> {
    return super.post(Routes.api_equities_prefix+CommonRoutes.api_pending_suffix + id);
  }
  public CancelStatus(motif: string,id: number): Observable<any> {
    console.log(motif); console.log(id);
    return super.post(Routes.api_equities_prefix+CommonRoutes.api_cancel_suffix + id,motif);
  }

  public AutoCompleteISINWithIdsValide(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_equities_prefix + "AutoCompleteWithIdsValide?isin=" + query
    );
  }
}
