import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CurveService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public Download(obj: any, filename: string) {
    return super.download(
      Routes.api_curve_prefix + CommonRoutes.api_download_suffix,
      filename,
      obj
    );
  }
}
