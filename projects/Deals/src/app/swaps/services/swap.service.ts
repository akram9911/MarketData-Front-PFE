import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { SwapDeal, SwapDealDto } from "../models/swap.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { swapCriteria } from "../models/swapCriteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class SwapDealService extends ApiService<SwapDeal> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<SwapDeal[]>> {
    return super.getPagedList(
      Routes.api_swapDeal_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<SwapDeal[]> {
    return super.getAnyList<SwapDeal>(Routes.api_swapDeal_prefix);
  }

  public GetById(id: number): Observable<SwapDeal> {
    return super.get(Routes.api_swapDeal_prefix + id + "/3");
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_swapDeal_prefix + Routes.api_count_suffix);
  }

  public Search(criteria: any): Observable<HttpResponse<SwapDeal[]>> {
    return super.postPagedList(
      Routes.api_swapDeal_prefix + Routes.api_search_suffix,
      criteria
    );
  }

  public SearchByIds(criteria): Observable<SwapDeal[]> {
    return super.postAny(
      Routes.api_swapDeal_prefix + "SearchCriteriaList",
      criteria
    );
  }

  public GetByKplusId(KplusId: Number): Observable<SwapDeal> {
    return super.get(
      Routes.api_swapDeal_prefix + Routes.api_Kplus_suffix + KplusId
    );
  }

  public Update(id: number, model: SwapDealDto): Observable<SwapDeal> {
    return this.put(Routes.api_swapDeal_prefix + id, model);
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_swapDeal_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
