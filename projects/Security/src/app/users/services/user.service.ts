import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { User } from "../models/user.model";
import { HttpClient, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import { UserUpdateDto } from "../models/user-update-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class UserService extends ApiService<User> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.SECURITY_API_URL;
  }

  public GetAll(): Observable<User[]> {
    return super.getAnyList<User>(Routes.api_user_prefix);
  }

  public GetById(id: number): Observable<User> {
    return super.get(Routes.api_user_prefix + id + "/2");
  }

  public Edit(model: UserUpdateDto, id: number): Observable<User> {
    return super.put(Routes.api_user_prefix + id, model);
  }

  public Add(model: UserUpdateDto): Observable<User> {
    return super.post(Routes.api_user_prefix, model);
  }

  public Delete(id: number): Observable<User> {
    return super.delete(Routes.api_user_prefix + id);
  }

  // Addins operations

  public AffectAddin(
    userId: number,
    addinId: number,
    active: boolean,
    expirationDate: Date
  ) {
    return super.put(
      Routes.api_user_prefix +
        "?id=" +
        userId +
        "&addinId=" +
        addinId +
        "&active=" +
        active +
        "&expirationDate=" +
        this.formatDate(expirationDate)
    );
  }

  public DeleteAddin(userId: number, addinId: number) {
    return super.delete(
      Routes.api_user_prefix + "?id=" + userId + "&addinId=" + addinId
    );
  }

  public AddClaim(userid: number, claimid: number): Observable<any> {
    return super.put(
      Routes.api_user_prefix + `?id=${userid}&securityClaimId=${claimid}`
    );
  }

  public DeleteClaim(userid: number, claimid: number): Observable<any> {
    return super.delete(
      Routes.api_user_prefix + `?id=${userid}&securityClaimId=${claimid}`
    );
  }
}
