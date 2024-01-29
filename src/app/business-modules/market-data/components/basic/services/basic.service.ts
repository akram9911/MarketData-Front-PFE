import { DatePipe } from "@angular/common";
import { HttpClient, HttpContext } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService, CACHED_ROUTE } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { BasicModel } from "../../../common/basic.model";
import * as Routes from "../../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BasicService extends ApiService<any> {
  class_endpoint = "";

  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public getAll(): Observable<any[]> {
    return super.getCommon(
      this.class_endpoint,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }
}

@Injectable({
  providedIn: "root",
})
export class CurrencyService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_currencies_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class CountryService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_countries_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class IssuerService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_issuers_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class IndexDescriptionService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_indexdescription_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class TenorDescriptionService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_tenordescription_prefix;
  }
}
