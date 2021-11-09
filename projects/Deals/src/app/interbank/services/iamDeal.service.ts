import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { IamDeal, IamDealDto } from "../models/iamDeal.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { iamDealCriteria } from "../models/iamDealCriteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class IamDealService extends ApiService<IamDeal> {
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
  ): Observable<HttpResponse<IamDeal[]>> {
    return super.getPagedList(
      Routes.api_iamDeal_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<IamDeal[]> {
    return super.getAnyList<IamDeal>(Routes.api_iamDeal_prefix);
  }

  public GetById(id: number): Observable<IamDeal> {
    return super.get(Routes.api_iamDeal_prefix + id + "/2");
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_iamDeal_prefix + Routes.api_count_suffix);
  }


  public Edit(model: IamDealDto, id: number): Observable<IamDeal> {
    return super.put(Routes.api_iamDeal_prefix + id, model);
  }

  public Search(
    criteria: iamDealCriteria
  ): Observable<HttpResponse<IamDeal[]>> {
    return super.postPagedList(
      Routes.api_iamDeal_prefix + Routes.api_search_suffix,
      criteria
    );
  }

  public GetByKplusId(KplusId: Number): Observable<IamDeal> {
    return super.get(
      Routes.api_iamDeal_prefix + Routes.api_Kplus_suffix + KplusId
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_iamDeal_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
