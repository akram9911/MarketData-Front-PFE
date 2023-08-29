import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import { Indice } from '../models/indice.model';
import { HttpClient, HttpResponse } from "@angular/common/http";
import { EnvService } from "src/app/core/services/settings/env.service";
import { DatePipe } from "@angular/common";
import { Observable } from 'rxjs';
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { IndiceDto } from '../models/indice-dto.model';
import { CompoIndice } from '../models/compo-indice.model';
import { IndiceSearchCriteria } from '../models/indice-search-criteria.model';

@Injectable({
  providedIn: 'root'
})
export class IndiceService extends ApiService<Indice> {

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
  ): Observable<HttpResponse<Indice[]>> {
    return super.getPagedList(Routes.api_indice_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize    );
  }
  public GetAll(): Observable<Indice[]> {
    return super.getList(Routes.api_indice_prefix);
  }


  public Count(): Observable<number> {
    return super.count(Routes.api_indice_prefix + CommonRoutes.api_count_suffix);
  }

  public GetById(id: number): Observable<Indice> {
    return super.get(Routes.api_indice_prefix + id + "/2");
  }

  public GetByIsin(isin : string): Observable<Indice> {
    return super.get(`${Routes.api_indice_prefix}?isin=${isin}` );
  }

  
 
  public getComposIndice(id: number): Observable<CompoIndice[]> {
    return super.getAnyList<CompoIndice>(
      Routes.api_indice_prefix + id + "/CompositionIndice"
    );
  }

  public Add(model: IndiceDto): Observable<Indice> {
    return super.post(Routes.api_indice_prefix+"WithCompo/", model);
  }

  public Edit(indiceId: number, model: IndiceDto): Observable<Indice> {
    return super.put(Routes.api_indice_prefix+"WithCompo/" + indiceId, model);
  }

  public Delete(indiceId: number): Observable<any> {
    return super.delete(Routes.api_indice_prefix + indiceId);
  }

  public Validate(isins: string[]): Observable<Indice[]> {
    return super.postAny<Indice>(
      Routes.api_indice_prefix + "Items/Validate",
      isins
    );
  }

  public AutoCompleteISIN(query: string): Observable<string[]> {
    return super.getAnyList<string>(
      Routes.api_indice_prefix + "AutoComplete?isin=" + query
    );
  }

  public AutoCompleteISINWithIds(query: string): Observable<any[]> {
    return super.getAnyList<string>(
      Routes.api_indice_prefix + "AutoCompleteWithIds?isin=" + query
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_indice_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
  public Search(
    criteria: IndiceSearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Indice[]>> {
    console.log(criteria);
    return super.SearchPost<Indice>(
      Routes.api_indice_prefix +
        CommonRoutes.api_search_suffix +
        `?pageNo=${pageNo}&pageSize=${pageSize}`,
      criteria
    );
  }


}
