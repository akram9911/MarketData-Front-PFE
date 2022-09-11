import { Component, OnInit } from "@angular/core";
import { AuthenticationService } from "../../services/authentication.service";
import { LocalUser } from "../../models/user.model";
import { groupBy, mergeMap, toArray, concatMap, map } from "rxjs/operators";
import { from, ReplaySubject, zip, of, merge } from "rxjs";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import {
  ClaimArea,
  ClaimOperation,
} from "projects/Security/src/app/claims/models/claim.model";
import { ClaimOperationService } from "projects/Security/src/app/claims/services/claim.service";

@Component({
  selector: "app-profil-info",
  templateUrl: "./profil-info.component.html",
  styleUrls: ["./profil-info.component.scss"],
})
export class ProfilInfoComponent implements OnInit {
  connectedUser: LocalUser;
  groupedProjects = [];
  claimOps: ClaimOperation[] = [];
  constructor(
    private _authService: AuthenticationService,
    private _coService: ClaimOperationService
  ) {}

  ngOnInit() {
    this._coService.getAll().subscribe((res) => {
      this.claimOps = res.sort((a, b) => (a.Id > b.Id ? -1 : 1));
    });
    this.connectedUser = this._authService.currentUserValue;
    let claims = this.connectedUser.claims;
    // claims.forEach((x) => {
    // if (x.ClaimArea == null) {
    //     x.ClaimArea = new ClaimArea();
    //     x.ClaimArea.Name = " - ";
    //   }
    //  });
    const projects = new Map<string, any>([]);
    from(this.connectedUser.claims)
      .pipe(
        groupBy((x) => x.ClaimProject.Name),
        mergeMap((group) => {
          return group.pipe(toArray());
        }),
        mergeMap((arr) => {
          return from(arr).pipe(
            groupBy((x) => x.ClaimArea==null ? "DEFAULT" : x.ClaimArea.Name),
            mergeMap((group) => {
              return group.pipe(toArray());
            })
          );
        })
      )
      .subscribe((res) => {
        this.groupedProjects.push({
          Project: res[0].ClaimProject.Name,
          Area: res[0].ClaimArea==null ? "DEFAULT" : res[0].ClaimArea.Name,
          Claims: res,
        });
      });

    /* this.connectedUser.claims.forEach(c => {
      if(c.ClaimProject.Name in projects.keys){
        let areas = projects.get(c.ClaimProject.Name)
        if
        projects.set(c.ClaimProject.Name, )
      }else{

      }
    })
 */
  }

  containsRight(claims: SecurityClaim[], operationId: number) {
    return claims.filter((x) => x.ClaimOperationID == operationId).length > 0
      ? true
      : false;
  }
}
