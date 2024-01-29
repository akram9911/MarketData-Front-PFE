import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BondSpreadSetting } from "../models/bond-spread-setting.model";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class BondSpreadSettingService extends ApiService<BondSpreadSetting> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<BondSpreadSetting> {
    return super.get(Routes.api_bond_spread_setting_prefix + id);
  }

  public GetAll(): Observable<BondSpreadSetting[]> {
    return super.getList(Routes.api_bond_spread_setting_prefix);
  }

  public Add(model: BondSpreadSetting): Observable<BondSpreadSetting> {
    return this.post(Routes.api_bond_spread_setting_prefix, model);
  }

  public Update(id: number, model: BondSpreadSetting): Observable<any> {
    return this.put(Routes.api_bond_spread_setting_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_bond_spread_setting_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BondSpreadSetting[]>> {
    return super.getPagedList(
      Routes.api_bond_spread_setting_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_bond_spread_setting_prefix + CommonRoutes.api_count_suffix
    );
  }

  public IsinExists(isin: string ) : Observable<any> {
    return this.get(`${Routes.api_bond_spread_setting_prefix}/IsIsinExists?isin=${isin}`)
  }
}
