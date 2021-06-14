import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { ApiService } from "src/app/core/services/api.service";
import { Role } from "../models/role.model";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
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
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<Role[]> {
    return super.getAnyList<Role>(Routes.api_role_prefix);
  }

  public GetById(id: number): Observable<Role> {
    return super.get(Routes.api_role_prefix + id + "/2");
  }

  public Edit(model: any, id: number): Observable<Role> {
    return super.put(Routes.api_role_prefix + id, model);
  }

  public Add(model: any): Observable<Role> {
    return super.post(Routes.api_role_prefix, model);
  }

  public Delete(id: number): Observable<Role> {
    return super.delete(Routes.api_role_prefix + id);
  }
}
