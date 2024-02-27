import { Component, OnInit, Inject } from "@angular/core";
import {
  ClaimProjectService,
  ClaimAreaService,
  ClaimOperationService,
} from "../../../claims/services/claim.service";
import {
  ClaimOperation,
  ClaimProject,
  ClaimArea,
} from "../../../claims/models/claim.model";
import { forkJoin, Observable } from "rxjs";
import {
  SecurityClaim,
  SecurityClaimDto,
} from "../../models/security-claim.model";
import { SecurityClaimDataService } from "../../services/security-claim-data.service";
import { SecurityClaimService } from "../../services/security-claim.service";
import { SecurityClaimData } from "../../models/security-claim-data.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-add",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  operations: ClaimOperation[] = [];
  projects: ClaimProject[] = [];
  areas: ClaimArea[] = [];
  datas: SecurityClaimData[] = [];

  securityClaim: SecurityClaim;
  selectedData: number[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _claimProjectService: ClaimProjectService,
    private _claimAreaService: ClaimAreaService,
    private _claimOperationService: ClaimOperationService,
    private _scdService: SecurityClaimDataService,
    private _scService: SecurityClaimService
  ) {}

  fillLists() {
    this._claimAreaService.getAll().subscribe(
      (res) => {
        this.areas = res;
      },
      (err) => {
        this.areas = [];
      }
    );
    this._claimProjectService.getAll().subscribe(
      (res) => {
        this.projects = res;
      },
      (err) => {
        this.projects = [];
      }
    );
    this._claimOperationService.getAll().subscribe(
      (res) => {
        this.operations = res;
      },
      (err) => {
        this.operations = [];
      }
    );
    this._scdService.GetAll().subscribe(
      (res) => {
        this.datas = res;
      },
      (err) => {
        this.datas = [];
      }
    );
  }

  ngOnInit() {
    this.securityClaim = new SecurityClaim();
    this._scService.GetById(this.data.element.Id).subscribe((res) => {
      this.securityClaim = res;
      this.selectedData = res.Datas.map((x) => {
        return x.Id;
      });
      console.log(res.Datas);
      console.log(this.selectedData);
    });
    this.fillLists();
  }

  submit() {
    this._scService.Add(this.securityClaim).subscribe(
      (res) => {
        const datasObs: Observable<any>[] = [];
        this.selectedData.forEach((d) => {
          datasObs.push(this._scService.AddData(res.Id, d));
        });
        forkJoin(datasObs).subscribe((res) => {
          this.dialogRef.close(1);
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
