import { Component, OnInit, Inject } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { Subject } from "rxjs";
import { SeedService } from "../../../services/seed.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { SeedEquityComponent } from "../seed-equity/seed-equity.component";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { SeedEquityDto, SeedCorpActionDto } from "../../../models/seed-dto.model";
import { takeUntil } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { SwiftCode, Country } from "../../../../common/models/common-models.model";
import {
  SwiftCodesService,
  CountriesService,
} from "../../../../basic/services/basic.service";

@Component({
  selector: "app-seed-corp-action",
  templateUrl: "./seed-corp-action.component.html",
  styleUrls: ["./seed-corp-action.component.scss"],
})
export class SeedCorpActionComponent implements OnInit {
  seedCorpActionForm: UntypedFormGroup;
  swiftCodes: SwiftCode[] = [];
  countries: Country[] = [];
  isLoadingResults = false;
  errors;
  saveToDBFlag = true;

  private _destroyed$ = new Subject();

  constructor(
    private seedService: SeedService,
    private swiftCodeService: SwiftCodesService,
    private countryService: CountriesService,
    public dialogRef: MatDialogRef<SeedEquityComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  corpActionCount: number;
  exDateYearStart: number;
  exDateYearEnd: number;
  swiftCodeName: string;
  isinCountryCode: string;

  fillLists(): void {
    this.swiftCodeService.getAll().subscribe(
      (res) => {
        this.swiftCodes = res;
      },
      (err) => {
        console.log(err);
      }
    );

    this.countryService.getAll().subscribe(
      (res) => {
        this.countries = res;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  initForm(): void {
    this.fillLists();
    this.seedCorpActionForm = this.fb.group({
      corpActionCount: [0, [Validators.required, ServerValidation]],
      exDateYearStart: [0, [Validators.required, ServerValidation]],
      exDateYearEnd: [0, [Validators.required, ServerValidation]],
      swiftCodeName: ["", [Validators.required, ServerValidation]],
      isinCountryCode: ["MA", [Validators.required, ServerValidation]],
    });
  }

  submit(): void {
    this.isLoadingResults = true;
    if (this.saveToDBFlag) {
      this.seedService
        .seedCorpActions(new SeedCorpActionDto(this.seedCorpActionForm.value))
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
              message: `${this.seedCorpActionForm.value.corpActionCount} Corporate Actions created successfully`,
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
        .seedExportCorpActions(
          new SeedCorpActionDto(this.seedCorpActionForm.value)
        )
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
              message: `${this.seedCorpActionForm.value.corpActionCount} Corporate Actions simulated successfully`,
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
