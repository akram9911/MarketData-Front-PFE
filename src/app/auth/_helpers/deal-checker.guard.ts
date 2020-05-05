import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';

@Injectable({ providedIn: 'root' })
export class DealCheckerGuard implements CanActivate {
    constructor(
        private router: Router,
        private authenticationService: AuthenticationService
    ) {}

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const currentUser = this.authenticationService.currentUserValue;
        if (currentUser.claims.find(x => x.ClaimProject.Name == 'dealcheck') ){
            // authorised so return true
            return true;
        }

        // not logged in so redirect to login page with the return url
        //Show snackbar alert
        this.router.navigate(['/not-authorized'], { queryParams: { returnUrl: state.url }});
        return false;
    }
}
