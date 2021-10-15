import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { environment } from 'src/environments/environment';
import { Entity } from '../models/entity.model';
import * as Routes from "../../common/routes";


@Injectable({
  providedIn: 'root'
})
export class EntityService extends ApiService<Entity>{

  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetByProjectId(projectId : number): Observable<Entity[]> {
    return super.getAnyList<Entity>(Routes.api_entity_prefix + projectId);
  }


}
