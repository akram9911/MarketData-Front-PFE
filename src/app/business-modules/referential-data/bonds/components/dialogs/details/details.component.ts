import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Bond } from "../../../models/bond.model";
import { BondService } from "../../../services/bond.service";
import {
  ReferenceDateMap,
  CouponMethodMap,
  IrregularCouponMap,
} from "../../../../common/enums/common-eums.enum";
import { BondEuropeanOption } from "../../../models/bond-european-option.model";
import * as moment from "moment";
import { BondConvertibilityOptions } from "../../../models/bond-convertibility-options.model";
import { BondCashFlows } from "../../../models/bond-cashflow.model";
import { saveAs } from "file-saver";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { TermSheet } from "src/app/business-modules/referential-data/common/models/termsheet.model";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent extends TerminateComponent implements OnInit {
  // Enums Maps
  referenceDateMap = ReferenceDateMap;
  couponMethodMap = CouponMethodMap;
  irregularCouponMap = IrregularCouponMap;

  selectedBond: Bond;
  forValidate: boolean;
  errors: any;
  bondOptions: BondEuropeanOption[] = [];
  bondOptionsDisplayColumns = [
    "StartDate",
    "EndDate",
    "Strike",
    "OptionType",
    "StyleOption",
    "OptionFrequency",
    "DateRolling",
    "NotificationPeriod",
    "DayType",
  ];

  bondConvertibilityOptions: BondConvertibilityOptions[] = [];
  bondConvertibilityOptionsDisplayColumns = [
    "StartDate",
    "EndDate",
    "ConvertedSecurityAssetClass",
    "ConvertedSecurityIsin",
    "ConversionRatio",
    "AccruedOnConversion",
    "ConversionType",
    "ConversionFrequency",
    "Settlement",
    "DateRolling",
    "NotificationPeriod",
    "DayType",
  ];

  bondCashFlows: BondCashFlows[] = [];
  bondCashFlowsDisplayColumns = [
    "PeriodStart",
    "PeriodEnd",
    "EffectiveRate",
    "PaymentDate",
    "InterestCashFlow",
    "RedemptionCashFlow",
    "TotalCashFlow",
    "ReimbursedNominal",
    "RemainingNominal",
    "FixStart",
    "FixEnd",
    "IndexationRate",
    "Mode",
    "AdditiveMargin",
    "MultiplicativeMargin",
    "Cap",
    "Floor",
    "ResetFrequency",
  ];

  termsheets: TermSheet[] = [];

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bondService: BondService
  ) {
    super();
  }

  ngOnInit() {
    this._bondService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.selectedBond = res;
      });
      if(this.data.forValidate){
        this.forValidate=true;
      }else{
        this.forValidate=false;
      }

    this._bondService
      .getBondOptions(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.bondOptions = res;
        },
        (err) => {
          this.bondOptions = [];
        }
      );

    this._bondService
      .getBondConvertibilityOptions(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.bondConvertibilityOptions = res;
        },
        (err) => {
          this.bondConvertibilityOptions = [];
        }
      );

    this._bondService
      .getBondCashFlows(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.bondCashFlows = res;
        },
        (err) => {
          this.bondCashFlows = [];
        }
      );

    this._bondService
      .getTermsheets(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.termsheets = res;
        },
        (err) => {
          this.termsheets = [];
        }
      );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  Download(file, filename) {
    const byteCharacters = atob(file);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray]);
    saveAs(blob, filename);
  }

  isDate(e) {
    return moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid();
  }
  onValidate(){
    this._bondService
    .validateStatus(this.data.element.ID)
    .pipe(takeUntil(this._destroyed$))
    .subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      (err) => {
        this.errors = err.message;
      }
    );
  }
  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
}
