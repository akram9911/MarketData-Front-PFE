import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { ClaimOperation, ClaimArea, ClaimProject } from "../models/claim.model";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../Common/routes";
import { ClaimCategory } from "../models/claim-category.enum";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class ClaimService<T> extends ApiService<T> {
  class_endpoint: string = "";

  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public Count(): Observable<number> {
    return super.count(this.class_endpoint + CommonRoutes.api_count_suffix);
  }

  public getAll(): Observable<T[]> {
    return super.getList(this.class_endpoint);
  }

  public GetById(id: number): Observable<T> {
    return super.get(this.class_endpoint + id + "/2");
  }

  public Add(model: T): Observable<T> {
    return this.post(this.class_endpoint, model);
  }

  public Update<UT>(id: number, model: UT): Observable<T> {
    return this.put(this.class_endpoint + id, model);
  }
  public Delete(id: number): Observable<T> {
    return this.delete(this.class_endpoint + id);
  }
}

@Injectable({
  providedIn: "root",
})
export class ClaimOperationService extends ClaimService<ClaimOperation> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_claim_operation_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class ClaimAreaService extends ClaimService<ClaimArea> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_claim_area_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class ClaimProjectService extends ClaimService<ClaimProject> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_claim_project_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class ClaimFactory {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {}

  Get(claimCategory: ClaimCategory) {
    switch (claimCategory) {
      case ClaimCategory.Area:
        return new ClaimAreaService(this.env, this.http, this.datePipe);
      case ClaimCategory.Operation:
        return new ClaimOperationService(this.env, this.http, this.datePipe);
      case ClaimCategory.Project:
        return new ClaimProjectService(this.env, this.http, this.datePipe);
    }
  }
}
