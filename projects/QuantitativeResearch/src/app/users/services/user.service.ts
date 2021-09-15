import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { User } from "../models/user.model";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { HttpResponse, HttpClient } from "@angular/common/http";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class UserService extends ApiService<User> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<User> {
    return super.get(Routes.api_users_prefix + id);
  }

  public GetAll(): Observable<User[]> {
    return super.getList(Routes.api_users_prefix);
  }

  public Add(element: User): Observable<User> {
    return this.post(Routes.api_users_prefix, element);
  }

  public Update(id: number, element: User): Observable<any> {
    return this.put(Routes.api_users_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_users_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<User[]>> {
    return super.getPagedList(
      Routes.api_users_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_users_prefix + CommonRoutes.api_count_suffix);
  }
}
