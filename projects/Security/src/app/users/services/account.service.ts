import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import * as Routes from '../../Common/routes'
import { Observable } from "rxjs";
import { RegisterDto } from "../models/register-dto.model";
import { SecurityClaim } from "../../security-claims/models/security-claim.model";

@Injectable({
  providedIn: "root"
})
export class AccountService extends ApiService<any> {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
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

  ConfirmEmail(userId : number, token : string) : Observable<any>{
    return super.post(Routes.api_account_prefix + 'ConfirmEmail?userId='+userId , token)
  }

  ChangePassword(currentPassword : string , newPassword : string) : Observable<any>{
    return super.put(Routes.api_account_prefix + 'ChangePassword', {CurrentPassword : currentPassword , NewPassword : newPassword})
  }

  GetUserInfoFromEmail(email : string) : Observable<any>{
    return super.get(Routes.api_account_info_prefix + '?email='+email);
  }
}
