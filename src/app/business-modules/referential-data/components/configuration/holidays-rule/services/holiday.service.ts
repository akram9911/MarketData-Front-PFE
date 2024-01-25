import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  Holiday,
  HolidayDto,
  HolidaysRule,
  HolidaysRuleDto,
} from "../models/holiday-rule.model";

import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class HolidayService extends ApiService<Holiday> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_holidays_prefix + id);
  }

  public Add(model: HolidayDto): Observable<Holiday> {
    return super.post(Routes.api_holidays_prefix, model);
  }

  public AddItems(models: HolidayDto[]): Observable<Holiday> {
    return super.post(Routes.api_holidays_prefix + "Items", models);
  }

  public Update(id: number, model: HolidayDto): Observable<Holiday> {
    return super.put(Routes.api_holidays_prefix + id, model);
  }
}
