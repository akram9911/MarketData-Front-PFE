import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { EmergencyLevel } from "../models/emergencylevel.model";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { HttpResponse, HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class EmergencyLevelService extends ApiService<EmergencyLevel> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<EmergencyLevel> {
    return super.get(Routes.api_emergency_level_prefix + id);
  }

  public GetAll(): Observable<EmergencyLevel[]> {
    return super.getList(Routes.api_emergency_level_prefix);
  }

  public Add(element: EmergencyLevel): Observable<EmergencyLevel> {
    return this.post(Routes.api_emergency_level_prefix, element);
  }

  public Update(id: number, element: EmergencyLevel): Observable<any> {
    return this.put(Routes.api_emergency_level_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_emergency_level_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<EmergencyLevel[]>> {
    return super.getPagedList(
      Routes.api_emergency_level_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_emergency_level_prefix + CommonRoutes.api_count_suffix
    );
  }
}
