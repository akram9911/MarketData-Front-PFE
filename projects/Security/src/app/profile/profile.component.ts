import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { from } from "rxjs";
import { groupBy, mergeMap, toArray } from "rxjs/operators";
import { ChangePasswordComponent } from "src/app/auth/components/change-password/change-password.component";
import { LocalUser } from "src/app/auth/models/user.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimOperation, ClaimArea } from "../claims/models/claim.model";
import { ClaimOperationService } from "../claims/services/claim.service";
import { SecurityClaim } from "../security-claims/models/security-claim.model";
import Swal from "sweetalert2";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-profile",
  templateUrl: "./profile.component.html",
  styleUrls: ["./profile.component.scss"],
})
export class ProfileComponent implements OnInit {
  connectedUser: LocalUser;
  groupedProjects = [];
  claimOps: ClaimOperation[] = [];

  overviewExpanded = false;
  matrixExpanded = true;

  constructor(
    private _authService: AuthenticationService,
    private _coService: ClaimOperationService,
    private dialog: MatDialog,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(true);
    this._coService.getAll().subscribe((res) => {
      this.claimOps = res.sort((a, b) => (a.Id > b.Id ? -1 : 1));
    });
    this.connectedUser = this._authService.currentUserValue;
    const claims = this.connectedUser.claims;
    claims.forEach((x) => {
      if (x.ClaimArea == null) {
        x.ClaimArea = new ClaimArea();
        x.ClaimArea.Name = " - ";
      }
    });
    const projects = new Map<string, any>([]);
    from(this.connectedUser.claims)
      .pipe(
        groupBy((x) => x.ClaimProject.Name),
        mergeMap((group) => {
          return group.pipe(toArray());
        }),
        mergeMap((arr) => {
          return from(arr).pipe(
            groupBy((x) => x.ClaimArea.Name),
            mergeMap((group) => {
              return group.pipe(toArray());
            })
          );
        })
      )
      .subscribe((res) => {
        this.groupedProjects.push({
          Project: res[0].ClaimProject.Name,
          Area: res[0].ClaimArea.Name,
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

  showVersion() {
    Swal.fire({
      title: "Error!",
      text: "Do you want to continue",
      icon: "error",
      confirmButtonText: "Cool",
    });
  }

  containsRight(claims: SecurityClaim[], operationId: number) {
    return claims.filter((x) => x.ClaimOperationID == operationId).length > 0
      ? true
      : false;
  }

  changePassword() {
    const dialogRef = this.dialog.open(ChangePasswordComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {});
  }
}
