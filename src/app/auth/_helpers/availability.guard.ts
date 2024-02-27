import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import {
  Router,
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { stat } from "fs";
import { Observable, of } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({ providedIn: "root" })
export class AvailabilityGuard implements CanActivate {
  constructor(
    private _router: Router,
    private _apistatusService: ApiStatusService,
    private _snackbar: MatSnackBar
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const project = route.data.project as string;
    return this._apistatusService.GetApiStatus(project).pipe(
      map((data) => {
        if (!data) {
          this._snackbar.open(
            "The selected module's endpoint configuration is either missing or incorrect. Please contact the platform administration.",
            "Close",
            { duration: 5000 }
          );
          return false;
        }
        return true;
      }),
      catchError((err, caught) => {
        this._snackbar.open(
          "The selected module is not working correctly. Please contact the platform administration.",
          "Close",
          { duration: 5000 }
        );
        return of(false);
      })
    );
  }
}

@Injectable({
  providedIn: "root",
})
export class ApiStatusService {
  private api_url = null;
  constructor(
    private _httpClient: HttpClient,
    private _envService: EnvService
  ) {}

  async loadApiUrlDynamically(projectName: string) {
    await this._envService.Deps$.subscribe((res) => {
      this.api_url = res.PlatformEnvironmentEndPoints.find(
        (x) => x.Project.Name == projectName
      ).UrlEndPoint.trim();
    });
  }

  GetApiStatus(project: string) {
    this.loadApiUrlDynamically(project);
    if (this.api_url) {
      return this._httpClient.get(this.api_url + "/ApiStatus");
    } else {
      return of(null);
    }
  }
}
