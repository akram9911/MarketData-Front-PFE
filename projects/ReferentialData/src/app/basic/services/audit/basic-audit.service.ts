import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import {
  AmortizationModeAudit,
  AssetClassAudit,
  BondSubClassAudit,
  CalendarAudit,
  CountryAudit,
  CurrencyAudit,
  DateRollingAudit,
  DayCountAudit,
  FormAudit,
  SectorAudit,
  SeniorityAudit,
  DayTypeAudit,
  FrequencyAudit,
  OptionStyleAudit,
  SettlementAudit,
  IndexationAudit,
  ModeAudit,
  EquityClassAudit,
  EquityTypeAudit,
  CorpActionTypeAudit,
  SwiftCodeAudit,
  QuotationModeAudit,
  StockExchangeAudit,
} from "../../../common/models/common-models.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BasicAuditService<T> extends ApiAuditService<T> {
  class_endpoint: string = "";

  constructor(protected http: HttpClient, protected env : EnvService) {

    super(http, env);

    super.loadApiUrlDynamically("referential");
  }

  public GetById(id: number): Observable<T> {
    return super.get(
      this.class_endpoint + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<T[]> {
    return super.getList(
      this.class_endpoint + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      this.class_endpoint + CommonRoutes.api_audit_suffix + Id + "/" + auditId
    );
  }
}

/**
 * Conventions Auditing Services
 */
export class CalendarAuditService extends BasicAuditService<CalendarAudit> {
  constructor(protected http: HttpClient,protected  env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_calendars_prefix;
  }
}
export class FrequencyAuditService extends BasicAuditService<FrequencyAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_frequencies_prefix;
  }
}
export class DateRollingAuditService extends BasicAuditService<DateRollingAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_date_rollings_prefix;
  }
}
export class DayCountAuditService extends BasicAuditService<DayCountAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_day_counts_prefix;
  }
}
export class DayTypeAuditService extends BasicAuditService<DayTypeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_day_types_prefix;
  }
}

/**
 * Commun Auditing Services
 */
export class AssetClassAuditService extends BasicAuditService<AssetClassAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_asset_classes_prefix;
  }
}
export class BondSubClassAuditService extends BasicAuditService<BondSubClassAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_bond_classes_prefix;
  }
}
export class FormAuditService extends BasicAuditService<FormAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_forms_prefix;
  }
}

export class EquityClassesAuditService extends BasicAuditService<EquityClassAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_equity_classes_prefix;
  }
}
export class EquityTypesAuditService extends BasicAuditService<EquityTypeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_equity_types_prefix;
  }
}
export class CountryAuditService extends BasicAuditService<CountryAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_countries_prefix;
  }
}

export class CurrencyAuditService extends BasicAuditService<CurrencyAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_currencies_prefix;
  }
}
export class SectorAuditService extends BasicAuditService<SectorAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_sectors_prefix;
  }
}
export class SeniorityAuditService extends BasicAuditService<SeniorityAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_seniorities_prefix;
  }
}
export class IndexationAuditService extends BasicAuditService<IndexationAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_indexations_prefix;
  }
}
export class ModeAuditService extends BasicAuditService<ModeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_modes_prefix;
  }
}
export class AmortizationModeAuditService extends BasicAuditService<AmortizationModeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_amortization_modes_prefix;
  }
}
export class CorpActionTypesAuditService extends BasicAuditService<CorpActionTypeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_corp_action_types_prefix;
  }
}
export class SwiftCodesAuditService extends BasicAuditService<SwiftCodeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_swift_codes_prefix;
  }
}
export class OptionStyleAuditService extends BasicAuditService<OptionStyleAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_option_styles_prefix;
  }
}
export class SettlementAuditService extends BasicAuditService<SettlementAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_settlements_prefix;
  }
}
export class QuotationModeAuditService extends BasicAuditService<QuotationModeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_quotation_modes_prefix;
  }
}

export class StockExchangeAuditService extends BasicAuditService<StockExchangeAudit> {
  constructor(protected http: HttpClient, protected env :EnvService) {
    super(http, env);
    this.class_endpoint = Routes.api_stock_exchange_prefix;
  }
}
