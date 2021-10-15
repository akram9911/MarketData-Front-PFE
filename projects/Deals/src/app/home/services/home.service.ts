import { ApiService } from "src/app/core/services/api.service";
import { Bond } from "../../bonds/models/bond.model";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";
import * as Routes from "../../common/routes";
import { EntityType } from "../models/common";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class HomeService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.DEALS_ETL_API_URL;
  }

  public GetByKplusId(KplusId: Number, EntityType: string): Observable<any> {
    switch (EntityType) {
      case "BondDeal":
        return super.get(
          Routes.api_bond_prefix + Routes.api_Kplus_Id_suffix + KplusId
        );
      case "EquityDeal":
        return super.get(
          Routes.api_equity_prefix + Routes.api_Kplus_Id_suffix + KplusId
        );
      case "FxForward":
        return super.get(
          Routes.api_fxforword_prefix + Routes.api_Kplus_Id_suffix + KplusId
        );
      case "FxSpot":
        return super.get(
          Routes.api_fxspot_prefix + Routes.api_Kplus_Id_suffix + KplusId
        );
      case "SwapDeal":
        return super.get(
          Routes.api_swapDeal_prefix + Routes.api_Kplus_Id_suffix + KplusId
        );
    }
  }

  public RefreshByKplusId(
    KplusId: Number,
    EntityType: string
  ): Observable<any> {
    switch (EntityType) {
      case "BondDeal":
        return super.get(
          Routes.api_bond_prefix + Routes.api_Load_By_Kplus_Id_suffix + KplusId
        );
      case "EquityDeal":
        return super.get(
          Routes.api_equity_prefix +
            Routes.api_Load_By_Kplus_Id_suffix +
            KplusId
        );
      case "FxForward":
        return super.get(
          Routes.api_fxforword_prefix +
            Routes.api_Load_By_Kplus_Id_suffix +
            KplusId
        );
      case "FxSpot":
        return super.get(
          Routes.api_fxspot_prefix +
            Routes.api_Load_By_Kplus_Id_suffix +
            KplusId
        );
      case "SwapDeal":
        return super.get(
          Routes.api_swapDeal_prefix +
            Routes.api_Load_By_Kplus_Id_suffix +
            KplusId
        );
    }
  }
}
