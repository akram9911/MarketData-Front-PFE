import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { DeploymentEnvironment } from "projects/Security/src/app/deployment-environment/models/deployment-environment.model";
import { DeploymentEnvironmentService } from "projects/Security/src/app/deployment-environment/services/deployment-environment.service";
import { BehaviorSubject, Observable, ReplaySubject, Subject } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class EnvService {
  public Deps$ = new ReplaySubject<DeploymentEnvironment>();

  constructor(private depService: DeploymentEnvironmentService) {}
  public getSetting() {
    this.depService.GetByShortName("CdgkProd").subscribe((res) => {
      this.Deps$.next(res);
      console.log("Environment Loaded")
    });
  }
}
