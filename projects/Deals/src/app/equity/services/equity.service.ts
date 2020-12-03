import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import { Equity } from '../models/equity.model';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Observable } from 'rxjs';
import * as Routes from '../../common/routes'
import * as CommonRoutes from 'src/app/core/common/routes'
import { equityCriteria } from '../models/equityCriteria.model';

@Injectable({
  providedIn: 'root'
})
export class EquityService extends ApiService<Equity> {

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DEALS_API_URL;
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Equity[]>> {
    return super.getPagedList(
      Routes.api_equity_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }


  public GetAll(): Observable<Equity[]> {
    return super.getAnyList<Equity>(Routes.api_equity_prefix );
  }

  public GetById(id: number): Observable<Equity> {
    return super.get(Routes.api_equity_prefix + id + "/2");
  }

  public Search(criteria : equityCriteria) : Observable<Equity[]> {
    return super.postAny<Equity>(Routes.api_equity_prefix + Routes.api_search_suffix,criteria)
  }

  public GetByKplusId(KplusId : Number) : Observable<Equity>
  {
    return super.get(Routes.api_equity_prefix + Routes.api_Kplus_suffix + KplusId);
  }

  public Count() : Observable<number>{
    return super.count(Routes.api_equity_prefix + Routes.api_count_suffix);
  }

  public Download(criteria: equityCriteria, fields: string[], filename : string) {
    return super.download(
      Routes.api_bond_prefix + CommonRoutes.api_download_suffix,
      filename,
      { ...criteria, FielsNameList: fields },
    );
  }
}
