import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { CorporateAction } from "../models/corporate-action.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { CorporateActionSearchCriteria } from "../models/search/corporate-action-search-criteria.model";
import { CorporateActionDto } from "../models/corporate-action-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CorporateActionService extends ApiService<CorporateAction> {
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
  ): Observable<HttpResponse<CorporateAction[]>> {
    return super.getPagedList(
      Routes.api_corporate_action_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_corporate_action_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<CorporateAction> {
    return super.get(Routes.api_corporate_action_prefix + id + "/2");
  }

  public Search(
    criteria: CorporateActionSearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<CorporateAction[]>> {
    return super.postPagedList(
      Routes.api_corporate_action_prefix +
        CommonRoutes.api_search_suffix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize,
      criteria
    );
  }

  public Add(model: CorporateActionDto): Observable<CorporateAction> {
    return super.post(Routes.api_corporate_action_prefix, model);
  }
  public Edit(
    model: CorporateActionDto,
    id: number
  ): Observable<CorporateAction> {
    return super.put(Routes.api_corporate_action_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_corporate_action_prefix + id);
  }

  public AutoCompleteISIN(query: string): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_corporate_action_prefix + "AutoComplete?isin=" + query
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_corporate_action_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
