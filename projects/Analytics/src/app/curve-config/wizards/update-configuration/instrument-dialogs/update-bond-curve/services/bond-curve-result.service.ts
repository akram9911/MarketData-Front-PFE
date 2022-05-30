import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BondCurveResult } from "../models/bond-curve-result.model";
import Routes from "../../../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BondCurveResultService extends ApiService<BondCurveResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<BondCurveResult> {
    return super.get(Routes.api_bond_curve_type_config_prefix + id);
  }

  public GetAll(): Observable<BondCurveResult[]> {
    return super.getList(Routes.api_bond_curve_type_config_prefix);
  }

  public Add(model): Observable<BondCurveResult> {
    return this.post(Routes.api_bond_curve_type_config_prefix, model);
  }

  public Update(id: number, model: BondCurveResult): Observable<any> {
    return this.put(Routes.api_bond_curve_type_config_prefix + id, model);
  }

  public SearchByInstrumentConfig(
    instrumentConfigID
  ): Observable<BondCurveResult[]> {
    return this.getAnyList(
      `${Routes.api_bond_curve_type_config_prefix}Search?instrumentConfigID=${instrumentConfigID}`
    );
  }

  public getFixingsByFolder(folder): Observable<string[]> {
    return this.getAnyList(
      Routes.api_bond_curve_type_config_prefix + "?folder=" + folder
    );
  }
  public getFixingsByDealIds(dealIds): Observable<string[]> {
    return this.postAny(
      Routes.api_bond_curve_type_config_prefix + "Fixings",
      dealIds
    );
  }

  public UpdateFixings(id: number, bondFixingIds): Observable<any> {
    return this.put(
      `${Routes.api_bond_curve_type_config_prefix}?id=${id}`,
      bondFixingIds
    );
  }
  public getIssuersByFolder(folders: string[]): Observable<any> {
    return this.postAny(
      `${Routes.api_bond_curve_type_config_prefix}/Issuers`,
      folders
    );
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_bond_curve_type_config_prefix + id);
  }
}
