import { Injectable } from '@angular/core';
import { ApiAuditService } from 'src/app/core/services/api-audit.service';
import { IndiceAudit } from '../../models/indice-audit.model';
import { HttpClient } from "@angular/common/http";
import { EnvService } from 'src/app/core/services/settings/env.service';

@Injectable({
  providedIn: 'root'
})
export class IndiceAuditService extends ApiAuditService<IndiceAudit> {

  constructor(protected http: HttpClient, protected env: EnvService) { 
    super(http, env);
    super.loadApiUrlDynamically("referential");
  }
}
