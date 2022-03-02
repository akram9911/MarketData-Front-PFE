import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { IssuerService } from "projects/ReferentialData/src/app/entities/services/entity.service";
import { forkJoin, Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  Curve,
  CurveConfigCountryMap,
  CurveConfigCurrency,
  CurveConfigCurrencyMap,
  CurveConfigTenorMap,
  CurveTypeMap,
  SwapLegIndexation,
} from "../../../../common/enums";
import { CurveResultService } from "../../../curve-type-config/services/curve-result.service";
import {
  Instrument,
  InstrumentConfiguration,
  InstrumentMap,
} from "../../../instrument-configuration/models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../../instrument-configuration/services/instrument-configuration.service";
import { BondCurveResult } from "../../models/bond-curve-result.model";
import { BondCurveResultService } from "../../services/bond-curve-result.service";
import { BondFixingService } from "../../services/bond-fixing.service";

@Component({
  selector: "app-update-bond-curve",
  templateUrl: "./update-bond-curve.component.html",
  styleUrls: ["./update-bond-curve.component.scss"],
})
export class UpdateBondCurveComponent implements OnInit {
  updateForm: FormGroup;
  curves = Curve;
  currencies = CurveConfigCurrency;
  indexations = SwapLegIndexation;

  allCurveTypes = [];
  curveTypes = [];
  instrumentConfigs = [];
  errors;

  bondFixings = [];
  fixingsLoading = false;
  fixingSelection = false;

  issuers = [];
  constructor(
    public dialogRef: MatDialogRef<UpdateBondCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private bondctService: BondCurveResultService,
    private curveResultService: CurveResultService,
    private bondFixingService: BondFixingService,
    private issuerService: IssuerService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      DiscountCurve: this.fb.array([]),
      ProjectionCurve: this.fb.array([]),
      SpecificBonds: [],
    });
    this.chargeFixings();
  }

  get DiscountCurve() {
    return this.updateForm.get("DiscountCurve") as FormArray;
  }
  get ProjectionCurve() {
    return this.updateForm.get("ProjectionCurve") as FormArray;
  }

  AddDiscountItem(element) {
    (this.updateForm.get("DiscountCurve") as FormArray).push(
      this.fb.group({
        Currency: [element?.Currency],
        Issuer: [element?.Issuer],
        CurveResultId: [element?.CurveResultId],
      })
    );
  }

  deleteDiscountCurve(idx) {
    this.DiscountCurve.removeAt(idx);
  }

  fillLists(): void {
    this.curveResultService.GetAll().subscribe(
      (res) => {
        this.curveTypes = res;
        this.allCurveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );
    this.issuerService.GetAll().subscribe(
      (res) => {
        this.issuers = res;
      },
      (err) => {
        this.issuers = [];
      }
    );
  }

  chargeFixings(): void {
    this.updateForm.setControl("ProjectionCurve", this.fb.array([]));
    this.fixingsLoading = true;
    if (this.data.CurveConfigurationType === "DealsIds") {
      this.bondctService
        .getFixingsByDealIds(this.data.deals)
        .subscribe((res) => {
          res.map((fixing) => {
            this.AddFixing({ Fixing: fixing });
          });
        });
    } else {
      const obs: Observable<any>[] = [];
      this.data.folders.map((folder) => {
        obs.push(this.bondctService.getFixingsByFolder(folder));
      });

      forkJoin(obs).subscribe((res) => {
        //flatten res

        const fixings = res.reduce((p: any[], c: any[]) => {
          return p.concat(c.filter((x) => p.indexOf(x) < 0));
        }, []);

        if (fixings.length > 0) {
          this.fixingsLoading = false;
          fixings.map((f) => {
            this.AddFixing({
              ID: null,
              Fixing: f,
              CurveResultID: null,
            });
          });
          this.fixingSelection = true;
        } else {
          this.fixingsLoading = false;
        }
      });
    }
  }

  AddFixing(item) {
    this.ProjectionCurve.push(
      this.fb.group({
        ID: item.ID || null,
        Fixing: { value: item.Fixing || null, disabled: true },
        CurveResultID: item.CurveResultID || null,
      })
    );
  }

  addFixings(fixings): void {
    if (fixings.length > 0) {
      fixings.map((fixing) => {
        (this.updateForm.get("ProjectionCurve") as FormArray).push(
          this.fb.group({
            ID: fixing.ID,
            Fixing: { value: fixing.Fixing, disabled: true },
            CurveResultID: [fixing.CurveResultID],
          })
        );
      });
    }
  }

  submitToWizard(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Success,
      data: this.updateForm.getRawValue(),
    });
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      this.updateForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
