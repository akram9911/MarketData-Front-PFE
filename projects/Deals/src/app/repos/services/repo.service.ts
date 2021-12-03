import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { RepoDeal, RepoDealDto } from "../models/repo.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { repoCriteria } from "../models/repoCriteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RepoService extends ApiService<RepoDeal> {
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
  ): Observable<HttpResponse<RepoDeal[]>> {
    return super.getPagedList(
      Routes.api_repoDeal_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<RepoDeal[]> {
    return super.getAnyList<RepoDeal>(Routes.api_repoDeal_prefix);
  }

  public GetById(id: number): Observable<RepoDeal> {
    return super.get(Routes.api_repoDeal_prefix + id + "/2");
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_repoDeal_prefix + Routes.api_count_suffix);
  }

  public Edit(model: RepoDealDto, id: number): Observable<RepoDeal> {
    return super.put(Routes.api_repoDeal_prefix + id, model);
  }

  public Search(criteria: repoCriteria): Observable<HttpResponse<RepoDeal[]>> {
    return super.postPagedList(
      Routes.api_repoDeal_prefix + Routes.api_search_suffix,
      criteria
    );
  }

  public GetByKplusId(KplusId: Number): Observable<RepoDeal> {
    return super.get(
      Routes.api_repoDeal_prefix + Routes.api_Kplus_suffix + KplusId
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_repoDeal_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
