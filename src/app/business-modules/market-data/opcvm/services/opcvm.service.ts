import { DatePipe } from '@angular/common';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { Opcvm } from '../models/opcvm.model';
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { OpcvmDto } from '../models/opcvm-dto.model';
import { OpcvmSearchCriteria } from '../models/opcvm-search-criteria.model';

@Injectable({
    providedIn: 'root'
  })

  export class VLOpcvmService extends ApiService<Opcvm> {
    constructor(
        private env: EnvService,
        protected http: HttpClient,
        protected datePipe: DatePipe
      ) {
        super(http, datePipe, env);
        super.loadApiUrlDynamically("marketdata");
    }

    public GetPagedList(
        pageNo: number,
        pageSize: number
        ): Observable<HttpResponse<Opcvm[]>> {
        return super.getPagedList(
            Routes.api_opcvm_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
        );
    }

    public AutoCompleteISIN(query: string): Observable<string[]> {
      return super.getAnyList<string>(
        Routes.api_opcvm_prefix + "AutoComplete?isin=" + query
      );
    }

    public Search(
        criteria: OpcvmSearchCriteria,
        pageNo: number,
        pageSize: number
      ): Observable<HttpResponse<Opcvm[]>> {
        return super.SearchPost<Opcvm>(
          Routes.api_opcvm_prefix +
            CommonRoutes.api_search_suffix +
            "?pageNo=" +
            pageNo +
            "&pageSize=" +
            pageSize,
          criteria
        );
      }

      public Download(obj: any, filename: string) {
        return super.download(
          Routes.api_opcvm_prefix + CommonRoutes.api_download_suffix,
          filename,
          obj
        );
      }
  }