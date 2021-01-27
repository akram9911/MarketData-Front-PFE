import { Injectable } from "@angular/core";
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from "@angular/router";
import { Observable } from "rxjs";
import { AuthenticationService } from "../services/authentication.service";

@Injectable({
  providedIn: "root",
})
export class ClaimGuard implements CanActivate {
  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    let project = next.data.project as string;
    let areas = next.data.areas as Array<string>;
    const currentUser = this.authenticationService.currentUserValue;
    let currentUserAreas =
      currentUser.claims
        .filter((x) => x.ClaimProject.Name == project)
        .map((x) => {
          return x.ClaimArea ? x.ClaimArea.Name : null;
        })
        .filter((x) => x != null) || [];

        console.log(currentUser.claims.filter((x) => x.ClaimProject.Name == project).length)
        console.log(project)
        console.log(areas)
        console.log( areas.every((a) => currentUserAreas.includes(a)))
    if(currentUser.claims.filter((x) => x.ClaimProject.Name == project).length > 0){
      if ( areas.every((a) => currentUserAreas.includes(a))) {
        // authorised so return true
        return true;
      }else{
        this.router.navigate(["/not-authorized"], {
          queryParams: { returnUrl: state.url },
        });
      }
    }else{
      return true
    }
    // not logged in so redirect to login page with the return url
    //Show snackbar alert
    this.router.navigate(["/not-authorized"], {
      queryParams: { returnUrl: state.url },
    });
    return false;
  }
}
