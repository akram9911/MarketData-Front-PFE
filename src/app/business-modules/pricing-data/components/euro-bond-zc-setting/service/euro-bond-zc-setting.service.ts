import { DatePipe } from "@angular/common";
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { EuroBond } from "../models/euro-bond.model";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { Bond } from "src/app/business-modules/referential-data/components/bonds/models/bond.model";

@Injectable({
  providedIn: 'root'
})
export class EuroBondZcSettingService  extends ApiService<EuroBond> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<EuroBond> {
    return super.get(Routes.api_euro_bond_config_prefix + id);
  }

  public GetAll(): Observable<EuroBond[]> {
    return super.getList(Routes.api_euro_bond_config_prefix);
  }

  public Add(model: EuroBond): Observable<EuroBond> {
    return this.post(Routes.api_euro_bond_config_prefix, model);
  }

  public Update(id: number, model: EuroBond): Observable<any> {
    return this.put(Routes.api_euro_bond_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_euro_bond_config_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<EuroBond[]>> {
    return super.getPagedList(
      Routes.api_euro_bond_config_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_euro_bond_config_prefix + CommonRoutes.api_count_suffix
    );
  }

  public AutoCompleteISIN(query: string): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_euro_bond_config_prefix + "AutoComplete?isin=" + query
    );
  }
  public GetByIsin(isin : string): Observable<EuroBond> {
    return super.get(`${Routes.api_euro_bond_config_prefix}?isin=${isin}` );
  }
  public IsinExists(isin: string ) : Observable<any> {
    return this.get(`${Routes.api_euro_bond_config_prefix}/IsIsinExists?isin=${isin}`)
  }


  public GetReferentialEuroBonds(): Observable<Bond[]> {
    return super.getAnyList<Bond>(`${Routes.api_euro_bond_config_prefix}Foreign` );
  }
}
