import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import {
  SeedDto,
  SeedEquityDto,
  SeedCorpActionDto,
} from "../models/seed-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class SeedService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public seedBonds(seed: SeedDto): Observable<any> {
    const params = new HttpParams()
      .append("bondCount", String(seed.bondCount))
      .append("issueDateYearStart", String(seed.issueDateYearStart))
      .append("issueDateYearEnd", String(seed.issueDateYearEnd))
      .append("maturityStartStepByYear", String(seed.maturityStartStepByYear))
      .append("maturityEndStepByYear", String(seed.maturityEndStepByYear));

    return this.postAny("/Data/Seed", {}, params);
  }

  public seedEquities(seed: SeedEquityDto): Observable<any> {
    const params = new HttpParams()
      .append("equityCount", String(seed.equityCount))
      .append(
        "introductionDateStartYear",
        String(seed.introductionDateStartYear)
      )
      .append("introductionDateEndYear", String(seed.introductionDateEndYear))
      .append("isinCountryCode", seed.isinCountryCode);

    return this.postAny("/Data/Seed", {}, params);
  }

  public seedCorpActions(seed: SeedCorpActionDto): Observable<any> {
    const params = new HttpParams()
      .append("corpActionCount", String(seed.corpActionCount))
      .append("exDateYearStart", String(seed.exDateYearStart))
      .append("exDateYearEnd", String(seed.exDateYearEnd))
      .append("swiftCodeName", seed.swiftCodeName)
      .append("isinCountryCode", seed.isinCountryCode);

    return this.postAny("/Data/Seed", {}, params);
  }

  // Export Methods

  public seedExportBonds(seed: SeedDto): Observable<any> {
    const params = new HttpParams()
      .append("bondCount", String(seed.bondCount))
      .append("issueDateYearStart", String(seed.issueDateYearStart))
      .append("issueDateYearEnd", String(seed.issueDateYearEnd))
      .append("maturityStartStepByYear", String(seed.maturityStartStepByYear))
      .append("maturityEndStepByYear", String(seed.maturityEndStepByYear));

    return this.downloadGet("/Data/Simulation", "Bonds.xlsx", params);
  }

  public seedExportEquities(seed: SeedEquityDto): Observable<any> {
    const params = new HttpParams()
      .append("equityCount", String(seed.equityCount))
      .append(
        "introductionDateStartYear",
        String(seed.introductionDateStartYear)
      )
      .append("introductionDateEndYear", String(seed.introductionDateEndYear))
      .append("isinCountryCode", seed.isinCountryCode);

    return this.downloadGet("/Data/Simulation", "Equities.xlsx", params);
  }

  public seedExportCorpActions(seed: SeedCorpActionDto): Observable<any> {
    const params = new HttpParams()
      .append("corpActionCount", String(seed.corpActionCount))
      .append("exDateYearStart", String(seed.exDateYearStart))
      .append("exDateYearEnd", String(seed.exDateYearEnd))
      .append("swiftCodeName", seed.swiftCodeName)
      .append("isinCountryCode", seed.isinCountryCode);

    return this.downloadGet(
      "/Data/Simulation",
      "CorporateActions.xlsx",
      params
    );
  }
}
