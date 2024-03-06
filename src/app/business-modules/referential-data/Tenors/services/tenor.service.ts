import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Tenor } from "../models/tenor.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class TenorService extends ApiService<Tenor> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetById(id: number): Observable<Tenor> {
    return super.get(Routes.api_tenor_prefix + id);
  }

  public GetAll(): Observable<Tenor[]> {
    return super.getList(Routes.api_tenor_prefix);
  }

  public Add(tenor: Tenor): Observable<Tenor> {
    return this.post(Routes.api_tenor_prefix, tenor);
  }

  public Update(id: number, tenor: Tenor): Observable<any> {
    return this.put(Routes.api_tenor_prefix + id, tenor);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_tenor_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Tenor[]>> {
    return super.getPagedList(
      Routes.api_tenor_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_tenor_prefix + CommonRoutes.api_count_suffix);
  }

  public GetItems(models: number[]):Observable<Tenor[]> {
    return super.getAnyList(Routes.api_tenor_prefix + "ItemsGet?ids=" + models);
  }
  public Download( filename: string) {
    return super.download(
      Routes.api_tenor_prefix + CommonRoutes.api_download_suffix,
      filename
    );
  }
}
