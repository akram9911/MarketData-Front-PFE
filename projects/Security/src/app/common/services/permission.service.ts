import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { environment } from 'src/environments/environment';
import * as Routes from "../../common/routes";
import { Permission } from '../models/permission.model';


@Injectable({
  providedIn: 'root'
})
export class PermissionService extends ApiService<Permission>{

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<Permission[]> {
    return super.getAnyList<Permission>(Routes.api_permission_prefix);
  }
}
