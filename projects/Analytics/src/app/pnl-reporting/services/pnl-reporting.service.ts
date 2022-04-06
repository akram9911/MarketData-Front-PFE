import { DatePipe } from '@angular/common';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import routes from '../../common/routes';
import {PnlReportingSearchCriteria} from '../models/pnl-reporting-search-criteria.model'

@Injectable({
  providedIn: 'root'
})
export class PnlReportingService  extends ApiService<any>{ 

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("cashpnl");
  }

  
  getSearchReportingResult(
    criteria: PnlReportingSearchCriteria
  ): Observable<HttpResponse<any[]>>  {
    return super.SearchPost(routes.API_REPORTING_PNL_ROUTE,criteria);
  }
}
