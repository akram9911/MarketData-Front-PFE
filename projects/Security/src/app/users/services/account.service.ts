import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { BASE_URL, environment } from "src/environments/environment";
import * as Routes from "../../common/routes";
import { Observable } from "rxjs";
import { RegisterDto } from "../models/register-dto.model";
import { SecurityClaim } from "../../security-claims/models/security-claim.model";
import * as VPSProdEnv from "src/environments/environment.vps.prod";
import * as VPSTestEnv from "src/environments/environment.vps";
import * as CDGKProdEnv from "src/environments/environment.cdgk.prod";
import * as CDGKTestEnv from "src/environments/environment.cdgk";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class AccountService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  Register(model: RegisterDto): Observable<any> {
    return super.post(Routes.api_account_prefix + "Register", model);
  }

  GenerateEmailConfirmationToken(userid: number): Observable<any> {
    return super.get(
      Routes.api_account_prefix +
        "GenerateEmailConfirmationToken?userId=" +
        userid
    );
  }

  GetCurrentUserClaims(): Observable<SecurityClaim[]> {
    return super.get(Routes.api_account_prefix + "CurrentUserSecurityClaims");
  }

  SendEmail(userId: number, subject: string, body: string): Observable<any> {
    return super.post(
      Routes.api_account_prefix + "SendEmail?userId=" + userId,
      { Subject: subject, Body: body }
    );
  }

  SendEmailAfterRegister(userId: number,location :string): Observable<any> {
    return super.post(
      Routes.api_account_prefix + "SendEmailRegister?userId=" + userId,location
    );
  }

  ConfirmEmail(userId: number, token: string): Observable<any> {
    return super.post(
      Routes.api_account_prefix + "ConfirmEmail?userId=" + userId,
      token
    );
  }

  ChangePassword(
    currentPassword: string,
    newPassword: string
  ): Observable<any> {
    return super.put(Routes.api_account_prefix + "ChangePassword", {
      CurrentPassword: currentPassword,
      NewPassword: newPassword,
    });
  }

  GetUserInfoFromEmail(email: string): Observable<any> {
    return super.get(Routes.api_account_info_prefix + "?email=" + email);
  }

  // ResetPassword(userId: number): Observable<any> {
  //   let pswPrefix = "";
  //   let local = true;
  //   switch (environment.environmentName) {
  //     case VPSProdEnv.environment.environmentName:
  //       pswPrefix = "/PSW";
  //       local = false;
  //       break;
  //     case VPSTestEnv.environment.environmentName:
  //       pswPrefix = "/PSW";
  //       local = false;
  //       break;
  //     case CDGKProdEnv.environment.environmentName:
  //       pswPrefix = "";
  //       local = false;
  //       break;
  //     case CDGKTestEnv.environment.environmentName:
  //       pswPrefix = ":5005";
  //       local = false;
  //       break;
  //   }
  //   let resetUrl = "";
  //   if (environment.environmentName == "") {
  //     resetUrl = "http://localhost:4200/security/reset-password";
  //   } else {
  //     resetUrl = BASE_URL + pswPrefix + "/security/reset-password";
  //   }
  //   return super.get(
  //     Routes.api_reset_password_prefix +
  //       `?userId=${userId}&resetUrl=${resetUrl}`
  //   );
  // }

  ResetPassword(email: string): Observable<any> {
    let pswPrefix = "";
    let local = true;
    switch (environment.environmentName) {
      case VPSProdEnv.environment.environmentName:
        pswPrefix = "/PSW";
        local = false;
        break;
      case VPSTestEnv.environment.environmentName:
        pswPrefix = "/PSW";
        local = false;
        break;
      case CDGKProdEnv.environment.environmentName:
        pswPrefix = "";
        local = false;
        break;
      case CDGKTestEnv.environment.environmentName:
        pswPrefix = ":5005";
        local = false;
        break;
    }
    let resetUrl = "";
    if (environment.environmentName == "") {
      resetUrl = "http://localhost:4200/security/reset-password";
    } else {
      resetUrl = BASE_URL + pswPrefix + "/security/reset-password";
    }
    return super.get(
      Routes.api_reset_password_prefix +
        `?userId=${email}&resetUrl=${resetUrl}`
    );
  }

  ConfirmResetPassword(
    userId: number,
    ResetToken: string,
    NewPassword: string
  ): Observable<any> {
    return super.put(Routes.api_reset_password_prefix, {
      userId,
      ResetToken,
      NewPassword,
    });
  }
}
