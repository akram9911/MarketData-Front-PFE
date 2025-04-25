import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Bond } from "../models/bond.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";

import { environment } from "src/environments/environment";
import { BondEuropeanOption } from "../models/bond-european-option.model";
import { BondConvertibilityOptions } from "../models/bond-convertibility-options.model";
import { BondCashFlows } from "../models/bond-cashflow.model";
import { BondSearchCriteria } from "../../entities/models/bond-search-criteria.model";
import { BondDto } from "../models/bond-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";
import { TermSheet } from "../../common/models/termsheet.model";

@Injectable({
  providedIn: "root",
})
export class BondService extends ApiService<Bond> {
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
  ): Observable<HttpResponse<Bond[]>> {
    return super.getPagedList(
      Routes.api_bond_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_bond_prefix + CommonRoutes.api_count_suffix);
  }

  public GetById(id: number): Observable<Bond> {
    return super.get(Routes.api_bond_prefix + id + "/2");
  }

  public GetByIsin(isin : string): Observable<Bond> {
    return super.get(`${Routes.api_bond_prefix}?isin=${isin}` );
  }

  public Search(
    criteria: BondSearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Bond[]>> {
    return super.SearchPost<Bond>(
      Routes.api_bond_prefix +
        CommonRoutes.api_search_suffix +
        `?pageNo=${pageNo}&pageSize=${pageSize}`,
      criteria
    );
  }

  public getBondOptions(id: number): Observable<BondEuropeanOption[]> {
    return super.getAnyList<BondEuropeanOption>(
      Routes.api_bond_prefix + id + "/BondOptions"
    );
  }

  public getBondConvertibilityOptions(
    id: number
  ): Observable<BondConvertibilityOptions[]> {
    return super.getAnyList<BondConvertibilityOptions>(
      Routes.api_bond_prefix + id + "/BondConvertibilityOptions"
    );
  }

  public getBondCashFlows(id: number): Observable<BondCashFlows[]> {
    return super.getAnyList<BondCashFlows>(
      Routes.api_bond_prefix + id + "/BondCashFlows"
    );
  }

  public getTermsheets(id: number): Observable<TermSheet[]> {
    return super.getAnyList<TermSheet>(
      Routes.api_bond_prefix + id + "/Termsheets"
    );
  }

  public Add(model: BondDto): Observable<Bond> {
    return super.post(Routes.api_bond_prefix, model);
  }

  public Edit(bondId: number, model: BondDto): Observable<Bond> {
    return super.put(Routes.api_bond_prefix + bondId, model);
  }

  public Delete(bondId: number): Observable<any> {
    return super.delete(Routes.api_bond_prefix + bondId);
  }

  public Validate(isins: string[]): Observable<Bond[]> {
    return super.postAny<Bond>(
      Routes.api_bond_prefix + "Items/Validate",
      isins
    );
  }

  public AutoCompleteISIN(query: string): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_bond_prefix + "AutoComplete?isin=" + query
    );
  }

  public AutoCompleteISINWithIds(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_bond_prefix + "AutoCompleteWithIds?isin=" + query
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_bond_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }

  public validateStatus(id: number): Observable<any> {
    return super.post(Routes.api_bond_prefix+CommonRoutes.api_validate_suffix + id);
  }
  public pendingStatus(id: number): Observable<any> {
    return super.post(Routes.api_bond_prefix+CommonRoutes.api_pending_suffix + id);
  }
  public CancelStatus(motif: string,id: number): Observable<any> {
    console.log(motif); console.log(id);
    return super.post(Routes.api_bond_prefix+CommonRoutes.api_cancel_suffix + id,motif);
  }
  public AutoCompleteISINWithIdsValide(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_bond_prefix + "AutoCompleteWithIdsValide?isin=" + query
    );
  }
}
