import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  BondCashFlows,
  BondCashFlowsDto,
} from "../models/bond-cashflow.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../components/common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { BondDto } from "../../components/entities/models/bond-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CashflowService extends ApiService<BondCashFlows> {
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
  ): Observable<HttpResponse<BondCashFlows[]>> {
    return super.getPagedList(
      Routes.api_bond_cashflows_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_bond_cashflows_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<BondCashFlows> {
    return super.get(Routes.api_bond_cashflows_prefix + id + "/2");
  }

  public Add(model: BondCashFlowsDto): Observable<BondCashFlows> {
    return super.post(Routes.api_bond_cashflows_prefix, model);
  }

  public Edit(id: number, model: BondCashFlowsDto): Observable<BondCashFlows> {
    return super.put(Routes.api_bond_cashflows_prefix + id, model);
  }

  public Generate(model: BondDto): Observable<BondCashFlows[]> {
    return super.postAny<BondCashFlows>(
      Routes.api_bond_cashflows_prefix + "Generate",
      model
    );
  }

  public AddItems(models: BondCashFlowsDto[]): Observable<BondCashFlows[]> {
    return super.postAny<BondCashFlows>(
      Routes.api_bond_cashflows_prefix + "Items",
      models
    );
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_bond_cashflows_prefix + id);
  }
}
