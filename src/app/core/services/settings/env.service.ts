import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { ActivatedRoute, Router } from "@angular/router";
import { DeploymentEnvironment } from "projects/Security/src/app/deployment-environment/models/deployment-environment.model";
import { DeploymentEnvironmentService } from "projects/Security/src/app/deployment-environment/services/deployment-environment.service";
import { BehaviorSubject, Observable, ReplaySubject, Subject } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class EnvService {
  public Deps$ = new ReplaySubject<DeploymentEnvironment>();

  constructor(
    private depService: DeploymentEnvironmentService,
    private snackBar: MatSnackBar,
    private route: Router
  ) {}

  /*
   *
   */
  public async getSetting() {
    if(environment.manualEndpoints){
      this.snackBar.open(`Manual endpoints loaded from env file!`, "", {
        duration: 1000,
      });
    }else{
      await this.depService
      .GetByShortName(environment.environmentName)
      .toPromise()
      .then((res) => {
        this.Deps$.next(res);
        this.snackBar.open(`${res.Name} has been loaded successfully !`, "", {
          duration: 1000,
        });
      })
      .catch((err: any) => {
        Promise.resolve();
        this.snackBar.open(
          `Error while loading PSW Environment ! Please contact application administration`
        );
      });
    }
  }
}
