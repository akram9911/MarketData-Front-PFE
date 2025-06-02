import { DatePipe } from '@angular/common';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { Opcvm } from '../models/opcvm.model';
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { OpcvmDto } from '../models/opcvm-dto.model';
import { OpcvmSearchCriteria } from '../models/opcvm-search-criteria.model';
import { OpcvmTermSheet } from '../models/opcvm-term-sheet.model';

@Injectable({
  providedIn: 'root'
})
export class OpcvmService extends ApiService<Opcvm> {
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
  ): Observable<HttpResponse<Opcvm[]>> {
    return super.getPagedList(
      Routes.api_opcvm_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_opcvm_prefix + CommonRoutes.api_count_suffix);
  }

  public GetById(id: number): Observable<Opcvm> {
    return super.get(Routes.api_opcvm_prefix + id + "/2");
  }

  public GetByIsin(isin : string): Observable<Opcvm> {
    return super.get(`${Routes.api_opcvm_prefix}?isin=${isin}` );
  }

  public Search(
    criteria: OpcvmSearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Opcvm[]>> {
    return super.SearchPost<Opcvm>(
      Routes.api_opcvm_prefix +
        CommonRoutes.api_search_suffix +
        `?pageNo=${pageNo}&pageSize=${pageSize}`,
      criteria
    );
  }

  public getTermsheets(id: number): Observable<OpcvmTermSheet[]> {
    return super.getAnyList<OpcvmTermSheet>(
      Routes.api_opcvm_prefix + id + "/Termsheets"
    );
  }

  public Add(model: OpcvmDto): Observable<Opcvm> {
    return super.post(Routes.api_opcvm_prefix, model);
  }

  public Edit(bondId: number, model: OpcvmDto): Observable<Opcvm> {
    return super.put(Routes.api_opcvm_prefix + bondId, model);
  }

  public Delete(bondId: number): Observable<any> {
    return super.delete(Routes.api_opcvm_prefix + bondId);
  }

  public AutoCompleteISIN(query: string): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_opcvm_prefix + "AutoComplete?isin=" + query
    );
  }
  public AutoCompleteISINWithIds(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_opcvm_prefix + "AutoCompleteWithIds?isin=" + query
    );
  }
  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_opcvm_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }

  public validateStatus(id: number): Observable<any> {
    return super.post(Routes.api_opcvm_prefix+CommonRoutes.api_validate_suffix + id);
  }
  public pendingStatus(id: number): Observable<any> {
    return super.post(Routes.api_opcvm_prefix+CommonRoutes.api_pending_suffix + id);
  }
  public CancelStatus(motif: string,id: number): Observable<any> {
    console.log(motif); console.log(id);
    return super.post(Routes.api_opcvm_prefix+CommonRoutes.api_cancel_suffix + id,motif);
  }
  public AutoCompleteISINWithIdsValide(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_opcvm_prefix + "AutoCompleteWithIdsValide?isin=" + query
    );
  }
}
