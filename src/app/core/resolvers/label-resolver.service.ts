import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  Resolve,
  RouterStateSnapshot,
} from "@angular/router";
import { of } from "rxjs";
import { catchError, mergeMap } from "rxjs/operators";
import { LabelConfigService } from "src/app/core/ui/components/label-config/services/label-config.service";

@Injectable({
  providedIn: "root",
})
export class LabelResolverService implements Resolve<any> {
  constructor(private lblService: LabelConfigService) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    this.lblService.setAPIUrl(route.data["project"])
    return this.lblService.GetAll().pipe(
      catchError((error) => {
        return [];
      }),
      mergeMap((res) => {
        if (res) {
          return of(res);
        } else {
          return [];
        }
      })
    );
  }
}
