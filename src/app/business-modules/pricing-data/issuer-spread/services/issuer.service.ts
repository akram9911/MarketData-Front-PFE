import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Issuer } from "../models/issuer.model";
import * as Routes from "../../components/common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class IssuerService extends ApiService<Issuer> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<Issuer> {
    return super.get(Routes.api_issuer_prefix + id);
  }

  public GetAll(): Observable<Issuer[]> {
    return super.getList(Routes.api_issuer_prefix);
  }

  public Add(model: any): Observable<Issuer> {
    return this.post(Routes.api_issuer_prefix, model);
  }

  public Update(id: number, model: any): Observable<any> {
    return this.put(Routes.api_issuer_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_issuer_prefix + id);
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_issuer_prefix + CommonRoutes.api_count_suffix
    );
  }
}
