import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { AuthenticationService } from "src/app/auth/services/authentication.service";

@Injectable({
  providedIn: "root",
})
export class UrlRedirectionService {
  constructor(
    private _authService: AuthenticationService,
    protected http: HttpClient
  ) {}

  GoWithToken(link: string, token = true) {
    if (token) {
      const user = this._authService.currentUserValue;
      window.open(link + `/help/root?k=${user.token}`, "_blank");
    } else {
      window.open(link, "_blank");
    }
  }
}
