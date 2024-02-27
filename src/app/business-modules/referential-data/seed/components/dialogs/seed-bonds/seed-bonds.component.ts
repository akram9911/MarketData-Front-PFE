import { Component, OnInit, Inject, OnDestroy } from "@angular/core";
import { SeedService } from "../../../services/seed.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { SeedDto } from "../../../models/seed-dto.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-seed-bonds",
  templateUrl: "./seed-bonds.component.html",
  styleUrls: ["./seed-bonds.component.scss"],
})
export class SeedBondsComponent implements OnInit, OnDestroy {
  seedBondForm: UntypedFormGroup;
  isLoadingResults = false;
  errors;
  saveToDBFlag = true;

  private _destroyed$ = new Subject();

  constructor(
    private seedService: SeedService,
    public dialogRef: MatDialogRef<SeedBondsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.seedBondForm = this.fb.group({
      bondCount: [0, [Validators.required, ServerValidation]],
      issueDateYearStart: [0, [Validators.required, ServerValidation]],
      issueDateYearEnd: [0, [Validators.required, ServerValidation]],
      maturityStartStepByYear: [0, [Validators.required, ServerValidation]],
      maturityEndStepByYear: [0, [Validators.required, ServerValidation]],
    });
  }

  submit(): void {
    this.isLoadingResults = true;
    if (this.saveToDBFlag) {
      this.seedService
        .seedBonds(new SeedDto(this.seedBondForm.value))
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
              message: `${this.seedBondForm.value.bondCount} Bonds created successfully.`,
            });
          },
          (err) => {
            this.errors = err;
            this.isLoadingResults = false;
          },
          () => {
            this.isLoadingResults = false;
          }
        );
    } else {
      this.seedService
        .seedExportBonds(new SeedDto(this.seedBondForm.value))
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
              message: `${this.seedBondForm.value.bondCount} Bonds simulated successfully.`,
            });
          },
          (err) => {
            this.errors = err;
            this.isLoadingResults = false;
          },
          () => {
            this.isLoadingResults = false;
          }
        );
    }
  }

  onNoClick() {
    this.dialogRef.close();
  }

  ngOnDestroy(): void {
    this._destroyed$.next();
    this._destroyed$.complete();
  }
}
