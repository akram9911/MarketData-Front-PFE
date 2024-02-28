import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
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

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  operations: ClaimOperation[] = [];
  projects: ClaimProject[] = [];
  areas: ClaimArea[] = [];
  datas: SecurityClaimData[] = [];

  securityClaim: SecurityClaimDto;
  selectedData: number[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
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
    this.securityClaim = new SecurityClaimDto();
    this.fillLists();
  }

  submit() {
    this._scService.Add(this.securityClaim).subscribe(
      (res) => {
        if (this.selectedData.length > 0) {
          const datasObs: Observable<any>[] = [];
          this.selectedData.forEach((d) => {
            datasObs.push(this._scService.AddData(res.Id, d));
          });
          forkJoin(datasObs).subscribe((res) => {
            this.dialogRef.close(1);
          });
        } else {
          this.dialogRef.close(1);
        }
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
