import { Component, OnInit, Inject } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Subject } from "rxjs";
import { SeedService } from "../../services/seed.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { SeedEquityComponent } from "../seed-equity/seed-equity.component";
import { ServerValidation } from "../../../corporate-action/dialogs/add/add.component";
import { SeedEquityDto, SeedCorpActionDto } from "../../models/seed-dto.model";
import { takeUntil } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { SwiftCode } from "../../../common/models/common-models.model";
import { SwiftCodesService } from "../../../basic/services/basic.service";

@Component({
  selector: "app-seed-corp-action",
  templateUrl: "./seed-corp-action.component.html",
  styleUrls: ["./seed-corp-action.component.scss"],
})
export class SeedCorpActionComponent implements OnInit {
  seedCorpActionForm: FormGroup;
  swiftCodes: SwiftCode[] = [];
  isLoadingResults = false;
  errors;

  private _destroyed$ = new Subject();

  constructor(
    private seedService: SeedService,
    private swiftCodeService: SwiftCodesService,
    public dialogRef: MatDialogRef<SeedEquityComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder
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
    this.seedService
      .seedCorpActions(new SeedCorpActionDto(this.seedCorpActionForm.value))
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: `${this.seedCorpActionForm.value.bondCount} Corporate Actions créés avec succès`,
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

  ngOnDestroy(): void {
    this._destroyed$.next();
    this._destroyed$.complete();
  }
}
