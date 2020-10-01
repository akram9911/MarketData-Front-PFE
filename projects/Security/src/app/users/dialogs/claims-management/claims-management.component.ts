import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SecurityClaim } from "../../../security-claims/models/security-claim.model";
import { UserService } from "../../services/user.service";
import { SecurityClaimService } from "../../../security-claims/services/security-claim.service";
import { Observable, forkJoin, from } from "rxjs";
import { groupBy, mergeMap, toArray } from 'rxjs/operators';

@Component({
  selector: "app-claims-management",
  templateUrl: "./claims-management.component.html",
  styleUrls: ["./claims-management.component.scss"]
})
export class ClaimsManagementComponent implements OnInit {
  claims: SecurityClaim[] = [];
  allClaims: SecurityClaim[] = [];
  selectedClaims: number[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<ClaimsManagementComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _userService: UserService,
    private _claimService: SecurityClaimService
  ) {}

  ngOnInit() {
    this.fillLists();
    this.fillClaims();
  }

  fillClaims() {
    this._claimService.GetByUserId(this.data.element.Id).subscribe(
      res => {
        this.claims = res;
      },
      err => {
        this.claims = [];
      }
    );
  }

  fillLists() {
    this._claimService.GetPagedList(1,999999).subscribe(
      res => {
        this.allClaims = res.body
        this.allClaims.sort((a,b) => a.Id > b.Id ? 1 : -1)


      },
      err => {
        this.allClaims = [];
      }
    );
  }

  AddClaims() {
    let obs: Observable<any>[] = [];
    this.selectedClaims.map(c => {
      obs.push(this._userService.AddClaim(this.data.element.Id, c));
    });

    forkJoin(obs).subscribe(
      res => {
        this.fillClaims();
      },
      err => {
        this.errors = err;
      }
    );
  }

  DeleteClaim(c: SecurityClaim) {
    this._userService.DeleteClaim(this.data.element.Id, c.Id).subscribe(
      res => {
        this.fillClaims();
      },
      err => {
        this.errors = err;
      }
    );
  }
}
