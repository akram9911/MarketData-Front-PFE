import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  BondEuropeanOption,
  BondEuropeanOptionDto,
} from "../models/bond-european-option.model";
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
export class BondOptionService extends ApiService<BondEuropeanOption> {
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
  ): Observable<HttpResponse<BondEuropeanOption[]>> {
    return super.getPagedList(
      Routes.api_bond_options_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_bond_options_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<BondEuropeanOption> {
    return super.get(Routes.api_bond_options_prefix + id + "/2");
  }

  public Add(model: BondEuropeanOptionDto): Observable<BondEuropeanOption> {
    return super.post(Routes.api_bond_options_prefix, model);
  }

  public AddItems(
    models: BondEuropeanOptionDto[]
  ): Observable<BondEuropeanOption[]> {
    return super.postAny<BondEuropeanOption>(
      Routes.api_bond_options_prefix + "Items",
      models
    );
  }

  public Edit(
    id: number,
    model: BondEuropeanOptionDto
  ): Observable<BondEuropeanOption> {
    return super.put(Routes.api_bond_options_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_bond_options_prefix + id);
  }
}
