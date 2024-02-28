import {
  ClaimAreaService,
  ClaimOperationService,
  ClaimProjectService,
} from "./../../../claims/services/claim.service";
import {
  ClaimProject,
  ClaimOperation,
  ClaimArea,
} from "./../../../claims/models/claim.model";
import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { SecurityClaim } from "../../../security-claims/models/security-claim.model";
import { UserService } from "../../services/user.service";
import { SecurityClaimService } from "../../../security-claims/services/security-claim.service";
import { Observable, forkJoin, from } from "rxjs";

@Component({
  selector: "app-claims-management",
  templateUrl: "./claims-management.component.html",
  styleUrls: ["./claims-management.component.scss"],
})
export class ClaimsManagementComponent implements OnInit {
  claims: SecurityClaim[] = [];
  allClaims: SecurityClaim[] = [];
  filteredClaims: SecurityClaim[] = [];
  selectedClaims: number[] = [];

  projects: ClaimProject[] = [];
  areas: ClaimArea[] = [];
  operations: ClaimOperation[] = [];

  selectedProject: number[] = [];
  selectedArea: number[] = [];
  selectedOperation: number[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<ClaimsManagementComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _userService: UserService,
    private _claimService: SecurityClaimService,
    private projectService: ClaimProjectService,
    private areaService: ClaimAreaService,
    private operationService: ClaimOperationService
  ) {}

  ngOnInit() {
    this.fillLists();
    this.fillClaims();
  }

  fillClaims() {
    this._claimService.GetByUserId(this.data.element.Id).subscribe(
      (res) => {
        this.claims = res;
      },
      (err) => {
        this.claims = [];
      }
    );
  }

  filterClaims() {
    const fullCondition =
      this.selectedProject.length > 0 && this.selectedArea.length > 0;
    const partialCondition =
      this.selectedProject.length > 0 && this.selectedArea.length > 0;
    this.filteredClaims = this.allClaims.filter((c) => {
      if (fullCondition) {
        if (
          this.selectedProject.indexOf(c.ClaimProjectID) != -1 &&
          this.selectedArea.indexOf(c.ClaimAreaID) != -1
        ) {
          return c;
        }
      } else {
        if (
          this.selectedProject.indexOf(c.ClaimProjectID) != -1 ||
          this.selectedArea.indexOf(c.ClaimAreaID) != -1 ||
          this.selectedOperation.indexOf(c.ClaimOperationID) != -1
        ) {
          return c;
        }
      }
    });
  }

  ClaimAffected(cid): boolean {
    return this.claims.map((c) => c.Id).indexOf(cid) != -1 ? true : false;
  }

  fillLists() {
    this._claimService.GetPagedList(1, 999999).subscribe(
      (res) => {
        this.allClaims = res.body;
        this.allClaims.sort((a, b) => (a.Id > b.Id ? 1 : -1));
      },
      (err) => {
        this.allClaims = [];
      }
    );

    this.projectService.getAll().subscribe((res) => (this.projects = res));
    this.areaService.getAll().subscribe((res) => (this.areas = res));
    this.operationService.getAll().subscribe((res) => (this.operations = res));
  }

  AddClaims() {
    const obs: Observable<any>[] = [];
    this.selectedClaims.map((c) => {
      obs.push(this._userService.AddClaim(this.data.element.Id, c));
    });

    forkJoin(obs).subscribe(
      (res) => {
        this.selectedClaims = [];
        this.fillClaims();
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  DeleteClaim(c: SecurityClaim) {
    this._userService.DeleteClaim(this.data.element.Id, c.Id).subscribe(
      (res) => {
        this.fillClaims();
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
