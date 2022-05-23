import { environment } from "src/environments/environment";
import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Observable } from "rxjs";
import {
  BondSeedDto,
  EquitySeedDto,
  FxForwardSeedDto,
  FxSpotSeedDto,
  IamSeedDto,
  RepoSeedDto,
  SwapSeedDto,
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
    super.loadApiUrlDynamically("deals");
  }

  public seedBonds(seed: BondSeedDto): Observable<any> {
    return this.postAny("/data/seedbond", seed);
  }

  public seedEquities(seed: EquitySeedDto): Observable<any> {
    return this.postAny("/data/seedequity", seed);
  }

  public seedFxSpots(seed: FxSpotSeedDto): Observable<any> {
    return this.postAny("//data/seedfxspot", seed);
  }

  public seedFxForwards(seed: FxForwardSeedDto): Observable<any> {
    return this.postAny("//data/seedfxforward", seed);
  }

  public seedSwaps(seed: SwapSeedDto): Observable<any> {
    return this.postAny("//data/seedswap", seed);
  }

  public seedRepos(seed: RepoSeedDto): Observable<any> {
    return this.postAny("//data/seedrepo", seed);
  }

  public seedIams(seed: IamSeedDto): Observable<any> {
    return this.postAny("//data/seediam", seed);
  }

  // Excel service calls
  public seedBondsExcel(seed: BondSeedDto): Observable<any> {
    return this.download("/data/seedbondexport", "seedbond.xlsx", seed);
  }

  public seedEquitiesExcel(seed: EquitySeedDto): Observable<any> {
    return this.download("/data/seedequityexport", "seedequity.xlsx", seed);
  }

  public seedFxSpotsExcel(seed: FxSpotSeedDto): Observable<any> {
    return this.download("/data/seedfxspotexport", "seedfxspot.xlsx", seed);
  }

  public seedFxForwardsExcel(seed: FxForwardSeedDto): Observable<any> {
    return this.download(
      "/data/seedfxforwardexport",
      "seedfxforward.xlsx",
      seed
    );
  }

  public seedSwapsExcel(seed: SwapSeedDto): Observable<any> {
    return this.download("/data/seedswapexport", "seedswap.xlsx", seed);
  }

  public seedReposExcel(seed: RepoSeedDto): Observable<any> {
    return this.download("/data/seedrepoexport", "seedrepo.xlsx", seed);
  }

  public seedIamsExcel(seed: IamSeedDto): Observable<any> {
    return this.download("/data/seediamexport", "seediam.xlsx", seed);
  }
}
