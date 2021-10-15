import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { FxForward } from "../models/fxforward.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { fxforwardCriteria } from "../models/fxforwardCriteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FxForwardService extends ApiService<FxForward> {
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
  ): Observable<HttpResponse<FxForward[]>> {
    return super.getPagedList(
      Routes.api_fxforword_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public GetAll(): Observable<FxForward[]> {
    return super.getAnyList<FxForward>(Routes.api_fxforword_prefix);
  }

  public GetById(id: number): Observable<FxForward> {
    return super.get(Routes.api_fxforword_prefix + id + "/2");
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_fxforword_prefix + Routes.api_count_suffix);
  }

  public Search(
    criteria: fxforwardCriteria
  ): Observable<HttpResponse<FxForward[]>> {
    return super.postPagedList(
      Routes.api_fxforword_prefix + Routes.api_search_suffix,
      criteria
    );
  }

  public GetByKplusId(KplusId: Number): Observable<FxForward> {
    return super.get(
      Routes.api_fxforword_prefix + Routes.api_Kplus_suffix + KplusId
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_fxforword_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
