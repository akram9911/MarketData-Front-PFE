import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthenticationService } from 'src/app/auth/services/authentication.service';

@Injectable({
  providedIn: 'root'
})
export class UrlRedirectionService {

  constructor(private _authService: AuthenticationService,protected http : HttpClient) { }

  GoWithToken(link : string){
    let user = this._authService.currentUserValue
    console.log(link + `/help/root?k=${user.token}`)
    window.open(link + `/help/root?k=${user.token}`,'_blank')
   /*  let user = this._authService.currentUserValue
    let params = {
      access_token : user.token
    }
    window.
    window.open(link,'_blank'); */
  }
}
