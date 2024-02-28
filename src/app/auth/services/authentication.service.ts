import { Injectable } from "@angular/core";
import { LocalUser } from "../models/user.model";
import { Observable, BehaviorSubject, empty, of } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import * as Routes from "src/app/core/common/routes";
import { environment } from "src/environments/environment";
import { map, tap, catchError } from "rxjs/operators";
import * as moment from "moment";
import { SecurityClaimService } from "projects/Security/src/app/security-claims/services/security-claim.service";
import { Router } from "@angular/router";
import { AccountService } from "projects/Security/src/app/users/services/account.service";
import { CookieService } from "ngx-cookie";
import * as Strings from "projects/QuantitativeResearch/src/app/_helpers/helpers";

@Injectable({
  providedIn: "root",
})
export class AuthenticationService {
  public currentUserSubject: BehaviorSubject<LocalUser>;
  public currentUser: Observable<LocalUser>;

  constructor(
    private http: HttpClient,
    private _claimService: SecurityClaimService,
    private _accountServiec: AccountService,
    private router: Router,
    private cookieService: CookieService
  ) {
    this.currentUserSubject = new BehaviorSubject<LocalUser>(
      JSON.parse(localStorage.getItem("currentUser"))
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): LocalUser {
    return this.currentUserSubject.value;
  }
  public getJwtToken() {
    return this.currentUserValue?.token;
  }
  public getJwtRefreshToken() {
    return this.currentUserValue?.refreshToken;
  }
  public login(username, password, ad: boolean) {
    const custom_headers = new HttpHeaders({
      "Content-Type": "application/x-www-form-urlencoded",
    });
    const grant_type = "password";
    const body = `username=${username}&password=${password}&grant_type=${grant_type}`;

    return this.http
      .post<any>(
        `${environment.SECURITY_API_URL}${
          ad ? Routes.api_adtoken_prefix : Routes.api_token_prefix
        }`,
        body,
        { headers: custom_headers }
      )
      .pipe(
        map((res) => {
          // store user details and jwt token in local storage to keep user logged in between page refreshes
          return res;
        })
      );
  }

  logout() {
    // remove user from local storage and set current user to null
    const options = { domain: "151.106.35.191", path: "/" };
    this.cookieService.remove("PlatformWebHelpMarketData", options);
    this.cookieService.remove("PlatformWebHelpQuantitativeResearch", options);
    this.cookieService.remove("PlatformWebHelpPricing", options);
    this.cookieService.remove("PlatformWebHelpRefenceData", options);
    this.cookieService.remove("PlatformWebHelpSecurity", options);
    this.cookieService.remove("PlatformWebHelpDeals", options);
    this.cookieService.remove("PlatformWebHelpPlatformDocs", options);

    this.cookieService.removeAll();

    localStorage.removeItem("currentUser");

    this.currentUserSubject.next(null);
    this.router.navigateByUrl("");
  }

  updateClaims(userId: number) {
    return this._accountServiec.GetCurrentUserClaims().pipe(
      map((claims) => {
        const u = this.currentUserValue;

        u.QR = { roles: this.getQRRoles(claims) };
        u.claims = claims;
        u.debug = true;
        u.projects = [...new Set( claims.map((x) => x.ClaimProject.Name))]
        localStorage.setItem("currentUser", JSON.stringify(u));
        this.currentUserSubject.next(u);
        return u;
      }),
      catchError((err, caught) => {
        const u = this.currentUserValue;
        u.claims = [];
        localStorage.setItem("currentUser", JSON.stringify(u));
        this.currentUserSubject.next(u);
        return of(1);
      })
    );
  }

  getQRRoles(claims): any {
    const roles = [];
    if (claims && claims.length && claims.length>0 ) {
      claims.forEach((element) => {
        if (element.Datas.find((y) => y.Key === Strings.Role)) {
          roles.push(element.Datas.find((y) => y.Key === Strings.Role).Value);
        }
      });
    }
    return roles;
  }

  accountInfo(tokenObj: any, ad: boolean): Observable<LocalUser> {
    const custom_headers = new HttpHeaders({
      Authorization: `Bearer ${tokenObj.access_token}`,
    });
    return this.http
      .get<any>(
        `${environment.SECURITY_API_URL}${Routes.api_account_info_prefix}`,
        {
          headers: custom_headers,
          withCredentials: false,
        }
      )
      .pipe(
        map((user) => {
          const u = new LocalUser();
          u.Id = user.Id;
          u.firstName = user.FirstName;
          u.lastName = user.LastName;
          u.username = user.UserName;
          u.email = user.Email;
          u.token = tokenObj.access_token;
          u.refreshToken = tokenObj.refresh_token;
          u.expiresIn = moment().add(tokenObj.expires_in, "seconds");
          u.AD = ad;

          localStorage.setItem("currentUser", JSON.stringify(u));
          this.currentUserSubject.next(u);
          return u;
        })
      );
  }

  refreshToken() {
    const user = this.currentUserValue;
    const custom_headers = new HttpHeaders({
      "Content-Type": "application/x-www-form-urlencoded",
    });
    const body = `refresh_token=${user.refreshToken}&client_id=PlatformWeb&grant_type=refresh_token`;
    return this.http.post<any>(
      `${environment.SECURITY_API_URL}${Routes.api_token_prefix}`,
      body,
      { headers: custom_headers }
    )
    // .//pipe(
    //     subscribe((tokenObj) => {
    //       // const u = new LocalUser();
    //       // u.Id = user.Id;
    //       // u.firstName = user.FirstName;
    //       // u.lastName = user.LastName;
    //       // u.username = user.UserName;
    //       // u.email = user.Email;
    //       user.token = tokenObj.access_token;
    //       user.refreshToken = tokenObj.refresh_token;
    //       user.expiresIn = moment().add(tokenObj.expires_in, "seconds");
    //       // u.AD = ad;

    //       localStorage.setItem("currentUser", JSON.stringify(user));
    //       this.currentUserSubject.next(user);
    //       return user;
    //     })
    //   //)
      ;
  }
  public refreshLogin() {
    const user = this.currentUserValue;
    const custom_headers = new HttpHeaders({
      "Content-Type": "application/x-www-form-urlencoded",
    });
    const grant_type = "refresh_token";
    const body = `refresh_token=${user.refreshToken}&client_id=PlatformWeb&grant_type=${grant_type}`;

    return this.http
      .post<any>(
        `${environment.SECURITY_API_URL}${Routes.api_token_prefix}`,
        body,
        { headers: custom_headers }
      )
      .pipe(
        map((tokenObj) => {
          user.token = tokenObj.access_token;
          user.refreshToken = tokenObj.refresh_token;
          user.expiresIn = moment().add(tokenObj.expires_in, "seconds");
          // u.AD = ad;

          localStorage.setItem("currentUser", JSON.stringify(user));
          this.currentUserSubject.next(user);
          return user;

        })
      );
  }

}
