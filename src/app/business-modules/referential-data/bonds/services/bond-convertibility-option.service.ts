import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  BondConvertibilityOptions,
  BondConvertibilityOptionsDto,
} from "../models/bond-convertibility-options.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BondConvertibilityOptionService extends ApiService<BondConvertibilityOptions> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BondConvertibilityOptions[]>> {
    return super.getPagedList(
      Routes.api_bond_convertibility_options_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_bond_convertibility_options_prefix +
        CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<BondConvertibilityOptions> {
    return super.get(Routes.api_bond_convertibility_options_prefix + id + "/2");
  }

  public Add(
    model: BondConvertibilityOptionsDto
  ): Observable<BondConvertibilityOptions> {
    return super.post(Routes.api_bond_convertibility_options_prefix, model);
  }

  public AddItems(
    models: BondConvertibilityOptionsDto[]
  ): Observable<BondConvertibilityOptions[]> {
    return super.postAny<BondConvertibilityOptions>(
      Routes.api_bond_convertibility_options_prefix + "Items",
      models
    );
  }

  public Edit(
    id: number,
    model: BondConvertibilityOptionsDto
  ): Observable<BondConvertibilityOptions> {
    return super.put(Routes.api_bond_convertibility_options_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_bond_convertibility_options_prefix + id);
  }
}
