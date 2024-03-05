import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import {
  HolidayRule,
  HolidaysRule,
  HolidaysRuleDto,
} from "../models/holiday-rule.model";
import { HttpResponse, HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { DatePipe } from "@angular/common";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../common/routes";
import { environment } from "src/environments/environment";
import { HolidayRuleDto } from "../models/holiday-rule-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class HolidaysRuleService extends ApiService<HolidaysRule> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<HolidaysRule[]>> {
    return super.getPagedList(
      Routes.api_holidays_rule_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_holidays_rule_prefix + CommonRoutes.api_count_suffix
    );
  }

  public GetById(id: number): Observable<HolidaysRule> {
    return super.get(Routes.api_holidays_rule_prefix + id);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_holidays_rule_prefix + id);
  }

  public Add(model: HolidaysRuleDto): Observable<HolidaysRule> {
    return super.post(Routes.api_holidays_rule_prefix, model);
  }

  public Update(id: number, model: HolidaysRuleDto): Observable<HolidaysRule> {
    return super.put(Routes.api_holidays_rule_prefix + id, model);
  }
  public Download( filename: string) {
    return super.download(
      Routes.api_holidays_rule_prefix+ CommonRoutes.api_download_suffix,
      filename
    );
  }
}
