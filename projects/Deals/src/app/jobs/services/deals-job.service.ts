import { Injectable } from '@angular/core';
import { DealsJob } from '../models/deals-job.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { ApiService } from 'src/app/core/services/api.service';
import { Observable } from 'rxjs';
import * as Routes from '../../common/routes'

@Injectable({
  providedIn: 'root'
})
export class DealsJobService extends ApiService<DealsJob> {

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DEALS_ETL_API_URL;
  }

  public GetAll() : Observable<DealsJob[]>{
    return super.getAnyList<DealsJob>(Routes.api_jobs_prefix)
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<DealsJob[]>> {
    return super.getPagedList(
      Routes.api_jobs_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }
}
