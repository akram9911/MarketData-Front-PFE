import { Component, Inject, OnInit } from "@angular/core";
import {
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BondService } from "src/app/business-modules/referential-data/bonds/services/bond.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { IssuerService } from "../../../../issuer-spread/services/issuer.service";
import { BondSpreadSettingService } from "../../../services/bond-spread-setting.service";

@Component({
  selector: "app-update",
  templateUrl: "./update.component.html",
  styleUrls: ["./update.component.scss"],
})
export class UpdateComponent implements OnInit {
  updateForm: UntypedFormGroup;
  errors;

  //auto complete isin
  searchIsinControl = new UntypedFormControl("");
  isins: string[];

  issuers = [];

  constructor(
    public dialogRef: MatDialogRef<UpdateComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private bondSpreadSettingService: BondSpreadSettingService,
    private bondService: BondService,
    private issuerService: IssuerService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    //console.log("in BondSpreadSettingComponent: UpdateComponent");
    this.initForm();
    this.fillLists();
  }

  initForm() {
    this.updateForm = this.fb.group({
      Isin: [{ value: this.data?.element?.Isin, disabled: this.data.update }],
      Name: [{ value: this.data?.element?.Name, disabled: true }],
      Issuer: [{ value: this.data?.element?.Issuer, disabled: true }],
      BondSpreadHistoriesDto: this.fb.array([]),
    });
    this.loadSpreadHistory();

    this.searchIsinControl.patchValue(this.data?.element?.Isin);
    this.data.update && this.searchIsinControl.disable();

    this.searchIsinControl.valueChanges.subscribe((v) => {
      this.bondService.AutoCompleteISIN(v).subscribe((res) => {
        this.isins = res;
      });
    });
  }

  fillLists() {
    this.issuerService.GetAll().subscribe(
      (res) => {
        this.issuers = res;
      },
      (err) => {
        this.issuers = [];
      }
    );
  }

  get BondSpreadHistories(): UntypedFormArray {
    return this.updateForm.get("BondSpreadHistoriesDto") as UntypedFormArray;
  }

  AddSpreadHistory(element = null) {
    this.BondSpreadHistories.push(
      this.fb.group({
        Spread: [element?.Spread, [Validators.required]],
        ValueDate: [element?.ValueDate, [Validators.required]],
        ID: element?.ID || 0,
      })
    );
  }

  deleteSpreadHistory(idx) {
    this.BondSpreadHistories.removeAt(idx);
  }

  loadSpreadHistory() {
    if (this.data.element != null) {
      this.data.element?.BondSpreadHistories.map((x) => {
        this.AddSpreadHistory(x);
      });
    }
  }

  selectedIsin(e) {
    const isin = e.option.viewValue;
    this.updateForm.patchValue({
      Issuer: "",
      Name: "",
    });
    this.bondSpreadSettingService.IsinExists(isin).subscribe(
      (res) => {
        this.errors =
          "The selected ISIN already exists in the Bond Spread Settings";
      },
      (err) => {
        this.bondService.GetByIsin(e.option.viewValue).subscribe((res) => {
          this.updateForm.patchValue({
            Name: res.Name,
            Issuer: res.Issuer?.ShortName,  //this.issuers.find((x) => x.ID === res.IssuerID)?.ShortName,
            Isin: e.option.viewValue,
          });
        });
      }
    );
  }

  submit() {
    if (this.data.update) {
      this.bondSpreadSettingService
        .Update(this.updateForm.getRawValue(), this.data.element.ID)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
            });
          },
          (err) => {
            this.errors = err;
          }
        );
    } else {
      this.bondSpreadSettingService
        .Add({
          ...this.updateForm.getRawValue(),
          Id: 0,
        })
        .subscribe(
          (res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
            });
          },
          (err) => {
            this.errors = err;
          }
        );
    }
  }
}
