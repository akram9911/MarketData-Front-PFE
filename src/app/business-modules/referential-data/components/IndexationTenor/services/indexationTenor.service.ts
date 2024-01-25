import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { IndexationTenor } from "../models/indexationTenor.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../common/routes";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class IndexationTenorService extends ApiService<IndexationTenor> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetById(id: number): Observable<IndexationTenor> {
    return super.get(Routes.api_indexation_tenor_prefix + id);
  }

  public GetAll(): Observable<IndexationTenor[]> {
    return super.getList(Routes.api_indexation_tenor_prefix);
  }

  public Add(tenor: IndexationTenor): Observable<IndexationTenor> {
    return this.post(Routes.api_indexation_tenor_prefix, tenor);
  }

  public Update(id: number, tenor: IndexationTenor): Observable<any> {
    return this.put(Routes.api_indexation_tenor_prefix + id, tenor);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_indexation_tenor_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<IndexationTenor[]>> {
    return super.getPagedList(
      Routes.api_tenor_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_indexation_tenor_prefix + CommonRoutes.api_count_suffix);
  }

  public AddItems(models: IndexationTenor[]): Observable<IndexationTenor[]> {
    return super.postAny<IndexationTenor>(
      Routes.api_indexation_tenor_prefix + "Items",
      models
    );
  }

  public UpdateItems(models: IndexationTenor[]):Observable<any> 
  {
    return super.putAny<IndexationTenor>(
      Routes.api_indexation_tenor_prefix,
      models
    );
  }

  public GetItems(id : number):Observable<IndexationTenor[]>{
    return super.getAnyList(Routes.api_indexation_tenor_prefix + "?indexationId=" + id);
  }
}
