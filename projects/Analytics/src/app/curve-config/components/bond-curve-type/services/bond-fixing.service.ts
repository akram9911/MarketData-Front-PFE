import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { BondFixingConfig } from '../models/bond-fixing-config.model';
import Routes from '../../../common/routes'
import { EnvService } from 'src/app/core/services/settings/env.service';
import { DatePipe } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class BondFixingService extends ApiService<BondFixingConfig> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<BondFixingConfig> {
    return super.get(Routes.api_bond_fixing_config_prefix + id);
  }

  public GetAll(): Observable<BondFixingConfig[]> {
    return super.getList(Routes.api_bond_fixing_config_prefix);
  }

  public Add(model): Observable<BondFixingConfig> {
    return this.post(Routes.api_bond_fixing_config_prefix, model);
  }

  public Update(id: number, model: any): Observable<any> {
    return this.put(Routes.api_bond_fixing_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_bond_fixing_config_prefix + id);
  }
}
