import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { FxSpot, FxSpotDealDto } from "../models/fxspot.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { fxspotCriteria } from "../models/fxspotCriteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FxSpotService extends ApiService<FxSpot> {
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
  ): Observable<HttpResponse<FxSpot[]>> {
    return super.getPagedList(
      Routes.api_fxspot_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<FxSpot[]> {
    return super.getAnyList<FxSpot>(Routes.api_fxspot_prefix);
  }

  public GetById(id: number): Observable<FxSpot> {
    return super.get(Routes.api_fxspot_prefix + id + "/2");
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_fxspot_prefix + Routes.api_count_suffix);
  }

  public Edit(model: FxSpotDealDto, id: number): Observable<FxSpot> {
    return super.put(Routes.api_fxspot_prefix + id, model);
  }

  public Search(criteria: fxspotCriteria): Observable<HttpResponse<FxSpot[]>> {
    return super.postPagedList(
      Routes.api_fxspot_prefix + Routes.api_search_suffix,
      criteria
    );
  }

  public GetByKplusId(KplusId: Number): Observable<FxSpot> {
    return super.get(
      Routes.api_fxspot_prefix + Routes.api_Kplus_suffix + KplusId
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_fxspot_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
