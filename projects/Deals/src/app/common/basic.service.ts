import { ApiService, CACHED_ROUTE } from "src/app/core/services/api.service";
import { BasicModel, Folder } from "./basic.model";
import { Injectable } from "@angular/core";
import { HttpClient, HttpContext, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BasicService extends ApiService<BasicModel> {
  class_endpoint = "";

  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  public getAll(): Observable<BasicModel[]> {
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
export class CurrenciesService extends BasicService {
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
export class DealTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_dealtypes_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class DealStatusService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_dealstatus_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class FolderService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint =
      Routes.api_folders_prefix + Routes.api_folders_by_token;
  }

  GetInstruments(folder): Observable<string[]> {
    return this.getAnyList(`${Routes.api_folders_prefix}?folder=${folder}`);
  }

  GetAllWithoutToken(): Observable<Folder[]> {
    return this.getAnyList(Routes.api_folders_prefix);
  }
}

@Injectable({
  providedIn: "root",
})
export class UserService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_users_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class CounterPartyService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_counterParties_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class ClearingModeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_clearingmode_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class LegTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_legtype_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class FloatingRateService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_floatingrate_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class PurposeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_purpose_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class InputModeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_inputmode_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class SellerService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_seller_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class CorrespondantService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_correspondant_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class BrokerService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_broker_prefix;
  }
}
