import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Bond, BondDealDto } from "../models/bond.model";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { bondCriteria } from "../models/bondCriteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BondDeal } from "projects/Solutions/src/app/deal-check/models/bonddeal.model";

@Injectable({
  providedIn: "root",
})
export class BondService extends ApiService<Bond> {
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
  ): Observable<HttpResponse<Bond[]>> {
    return super.getPagedList(
      Routes.api_bond_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public GetAll(): Observable<Bond[]> {
    return super.getAnyList<Bond>(Routes.api_bond_prefix);
  }

  public GetById(id: number): Observable<Bond> {
    return super.get(Routes.api_bond_prefix + id + "/2");
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_bond_prefix + Routes.api_count_suffix);
  }

  public Search(criteria: bondCriteria): Observable<HttpResponse<Bond[]>> {
    return super.postPagedList(
      Routes.api_bond_prefix + Routes.api_search_suffix,
      criteria
    );
  }
  public SearchByIds(criteria): Observable<Bond[]> {
    return super.postAny(
      Routes.api_bond_prefix + "SearchCriteriaList",
      criteria
    );
  }

  public GetByKplusId(KplusId: Number): Observable<Bond> {
    return super.get(
      Routes.api_bond_prefix + Routes.api_Kplus_suffix + KplusId
    );
  }

  public getIsinsByFolders(folders: string[]): Observable<any> {
    return super.postAny<any>(Routes.api_bond_prefix + "Folders", folders);
  }

  public Edit(model: BondDealDto, id: number): Observable<BondDeal> {
    return super.put(Routes.api_bond_prefix + id, model);
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_bond_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
