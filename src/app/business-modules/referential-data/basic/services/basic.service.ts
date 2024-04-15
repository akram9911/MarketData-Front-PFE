import { Injectable } from "@angular/core";
import { ApiService, CACHED_ROUTE } from "src/app/core/services/api.service";
import { BasicModel } from "../../common/models/basic-model.model";
import { environment } from "src/environments/environment";
import { DatePipe } from "@angular/common";
import { HttpClient, HttpContext, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BondSubClass, Indexation } from "../../common/models/common-models.model";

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
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BasicModel[]>> {
    return super.getPagedList(
      this.class_endpoint + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(this.class_endpoint + CommonRoutes.api_count_suffix);
  }

  public getAll(): Observable<BasicModel[]> {
    return super.getCommon(
      this.class_endpoint,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }

  public GetById(id: number): Observable<BasicModel> {
    return super.get(this.class_endpoint + id + "/2");
  }
  public GetByShortName(shortName: string): Observable<BasicModel> {
    return super.get(this.class_endpoint + `?shortName=${shortName}`);
  }

  public Add(model: BasicModel): Observable<BasicModel> {
    return this.post(this.class_endpoint, model);
  }

  public Update(id: number, model: BasicModel): Observable<any> {
    return this.put(this.class_endpoint + id, {
      ShortName: model.ShortName,
      Description: model.Description,
    });
  }

  public Delete(id: number): Observable<any> {
    return this.delete(this.class_endpoint + id);
  }
  public Download( filename: string) {
    return super.download(
      this.class_endpoint+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}

/**
 * Conventions
 */
@Injectable({
  providedIn: "root",
})
export class CalendarService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_calendars_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class FrequencyService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_frequencies_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class DateRollingService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_date_rollings_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class DayCountService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_day_counts_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class DayTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_day_types_prefix;
  }
}

/**
 * Commun services
 */
@Injectable({
  providedIn: "root",
})
export class AssetClassesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_asset_classes_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class BondSubClassService extends ApiService<BondSubClass>  {
  class_endpoint = "";

  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<BondSubClass[]>> {
    return super.getPagedList(
      Routes.api_bond_classes_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_bond_classes_prefix + CommonRoutes.api_count_suffix);
  }

  public getAll(): Observable<BondSubClass[]> {
    return super.getCommon(
      Routes.api_bond_classes_prefix,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }

  public GetById(id: number): Observable<BondSubClass> {
    return super.get(Routes.api_bond_classes_prefix + id + "/2");
  }
  public GetByShortName(shortName: string): Observable<BondSubClass> {
    return super.get(Routes.api_bond_classes_prefix + `?shortName=${shortName}`);
  }

  public Add(model: BondSubClass): Observable<BondSubClass> {
    return this.post(Routes.api_bond_classes_prefix, model);
  }

  public Update(id: number, model: BondSubClass): Observable<any> {
    return this.put(Routes.api_bond_classes_prefix + id, {
      ShortName: model.ShortName,
      Description: model.Description,
      Category: model.Category,
    });
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_bond_classes_prefix + id);
  }
  public Download( filename: string) {
    return super.download(
      Routes.api_bond_classes_prefix+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}
@Injectable({
  providedIn: "root",
})
export class FormsService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_forms_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class EquityClassesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_equity_classes_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class EquityTypesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_equity_types_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class CountriesService extends BasicService {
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
export class SectorsService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_sectors_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class SenioritiesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_seniorities_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class IndexationsService extends ApiService<Indexation> {
  class_endpoint = "";

  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Indexation[]>> {
    return super.getPagedList(
      Routes.api_indexations_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_indexations_prefix + CommonRoutes.api_count_suffix);
  }

  public getAll(): Observable<Indexation[]> {
    return super.getCommon(
      Routes.api_indexations_prefix,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }

  public GetById(id: number): Observable<Indexation> {
    return super.get(Routes.api_indexations_prefix + id + "/2");
  }
  public GetByShortName(shortName: string): Observable<Indexation> {
    return super.get(Routes.api_indexations_prefix + `?shortName=${shortName}`);
  }

  public Add(model: Indexation): Observable<Indexation> {
    return this.post(Routes.api_indexations_prefix, model);
  }

  public Update(id: number, model: Indexation): Observable<any> {
    return this.put(Routes.api_indexations_prefix + id, {
      ShortName: model.ShortName,
      Description: model.Description,
      IndexPrincipal: model.IndexPrincipal,
      CurrencyID : model.CurrencyID,
      DayCountID : model.DayCountID,
      StockExchangeID : model.StockExchangeID,
      PublishFrequencyID : model.PublishFrequencyID,
      CalendarID : model.CalendarID,
      CouponFrequencyID : model.CouponFrequencyID
    });
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_indexations_prefix + id);
  }

  public Download( filename: string) {
    return super.download(
      Routes.api_indexations_prefix+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}
@Injectable({
  providedIn: "root",
})
export class ModesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_modes_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class AmortizationModesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_amortization_modes_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class CorpActionTypesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_corp_action_types_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class SwiftCodesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_swift_codes_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class OptionStylesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_option_styles_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class SettlementsService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_settlements_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class QuotationModesService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_quotation_modes_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class StockExchangeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_stock_exchange_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class DepositaireService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_depositaires_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class DepositaireCentralService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_DepositairesCentral_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class MarketTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_markettype_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class MaturityCodeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_maturitycode_prefix;
  }
}



@Injectable({
  providedIn: "root",
})
export class QuotationTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_quotationtype_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class RateTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_ratetype_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class RoundingMethodService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_roundingmethod_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class RiskCategoryService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_riskcategory_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class YieldFormulaService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_yieldformula_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class QuantityTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_quantitytype_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class ValidationStatusService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_validation_status_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class SocieteGestionService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_societe_gestion_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class SecuritySectorService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_security_sector_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class RateNatureService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_rate_natures_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class DateRollingConventionService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_daterollingconventions_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class SecteurGestionService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_secteur_gestion_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class QuotationNatureService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_quotation_nature_prefix;
  }
}
@Injectable({
  providedIn: "root",
})
export class RiskSecteurService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_risk_secteur_prefix;
  }
}


@Injectable({
  providedIn: "root",
})
export class CityService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_city_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class OpcvmFundTypeService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_opcvm_fund_type_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class DividendPolicyService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_dividend_policy_prefix;
  }
}

@Injectable({
  providedIn: "root",
})
export class JourVLService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_jour_VL_prefix;
  }
}

@Injectable()
export class CategorieFiscaleService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_categorie_fiscale_prefix;
  }
}

@Injectable()
export class ModeReglementService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_mode_reglement_prefix;
  }
}

@Injectable()
export class StatutLegalService extends BasicService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(env, http, datePipe);
    this.class_endpoint = Routes.api_statut_legal_prefix;
  }
}
