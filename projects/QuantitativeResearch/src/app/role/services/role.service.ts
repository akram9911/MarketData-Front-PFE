import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { DatePipe } from "@angular/common";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { Role } from "../models/role.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RoleService extends ApiService<Role> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Role> {
    return super.get(Routes.api_roles_prefix + id);
  }

  public GetAll(): Observable<Role[]> {
    return super.getList(Routes.api_roles_prefix);
  }

  public Add(element: Role): Observable<Role> {
    return this.post(Routes.api_roles_prefix, element);
  }

  public Update(id: number, element: Role): Observable<any> {
    return this.put(Routes.api_roles_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_roles_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Role[]>> {
    return super.getPagedList(
      Routes.api_roles_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_roles_prefix + CommonRoutes.api_count_suffix);
  }
}
