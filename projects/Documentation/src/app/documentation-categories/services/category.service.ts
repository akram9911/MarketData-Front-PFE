import { Injectable } from "@angular/core";
import { Category } from "../models/category.model";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class CategoryService extends ApiService<Category> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("platformdocs");
  }

  public GetAll(): Observable<Category[]> {
    return super.getList(Routes.api_categories_prefix);
  }

  public GetById(id: number): Observable<Category> {
    return super.get(Routes.api_categories_prefix + id);
  }

  public Add(model: Category): Observable<Category> {
    return super.post(Routes.api_categories_prefix, model);
  }

  public Update(id: number, model: Category): Observable<any> {
    return super.put(Routes.api_categories_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_categories_prefix + id);
  }
}
