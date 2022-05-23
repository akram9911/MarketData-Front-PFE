import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { SwapFixing } from '../models/swap-fixing.model';
import Routes from '../../../common/routes'

@Injectable({
  providedIn: 'root'
})
export class SwapFixingService extends ApiService<SwapFixing> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<SwapFixing> {
    return super.get(Routes.api_swap_fixing_config_prefix + id);
  }

  public GetAll(): Observable<SwapFixing[]> {
    return super.getList(Routes.api_swap_fixing_config_prefix);
  }

  public Add(model): Observable<SwapFixing> {
    return this.post(Routes.api_swap_fixing_config_prefix, model);
  }

  public Update(id: number, model: any): Observable<any> {
    return this.put(Routes.api_swap_fixing_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_swap_fixing_config_prefix + id);
  }


}
