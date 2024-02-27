import { COMMA, ENTER } from "@angular/cdk/keycodes";
import {
  Component,
  ElementRef,
  Inject,
  OnInit,
  ViewChild,
} from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { MatLegacyAutocompleteSelectedEvent as MatAutocompleteSelectedEvent } from "@angular/material/legacy-autocomplete";
import { MatLegacyChipInputEvent as MatChipInputEvent } from "@angular/material/legacy-chips";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BondService } from "projects/Deals/src/app/bonds/services/bond.service";
import { forkJoin, Observable } from "rxjs";
import { map, startWith } from "rxjs/operators";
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
import { CurveResultService } from "../../../../components/curve-type-config/services/curve-result.service";

import { BondCurveResultService } from "./services/bond-curve-result.service";
import { BondFixingService } from "./services/bond-fixing.service";
import { CurveResult } from "../../../../components/curve-type-config/models/curve-result.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
@Component({
  selector: "app-update-bond-curve",
  templateUrl: "./update-bond-curve.component.html",
  styleUrls: ["./update-bond-curve.component.scss"],
})
export class UpdateBondCurveComponent implements OnInit {
  updateForm: UntypedFormGroup;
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
  isins = [];

  //auto complete isins
  searchIsinControl = new UntypedFormControl("");
  filteredIsins: Observable<any>;
  isinsToUpdate = [];

  //search curve results
  filteredDiscountingCurves: Observable<CurveResult[]>[] = [];
  filteredProjectionCurves: Observable<CurveResult[]>[] = [];
  constructor(
    public dialogRef: MatDialogRef<UpdateBondCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private bondctService: BondCurveResultService,
    private curveResultService: CurveResultService,
    private bondFixingService: BondFixingService,
    private bondDealService: BondService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      ID: this.data?.element?.ID || 0,
      DiscountingResults: this.fb.array([]),
      ProjectionResults: this.fb.array([]),
    });

    //TODO : Add specific isins for autocompelete
    this.chargeFixings();

    if (this.data.CurveConfigurationType === "DealsIds") {
      this.createDiscount();
    } else {
      this.data.element?.DiscountingResults.map((d) => {
        this.AddDiscountItem(d);
      });
      this.selectedIsins =
        this.data.element?.SpecificIsins.map((x) => x.Isin) || [];
      this.isinsToUpdate = this.data.element?.SpecificIsins;
    }

    //autocomplete isins
    this.filteredIsins = this.searchIsinControl.valueChanges.pipe(
      startWith(""),
      map((value) => this._filterIsins(value))
    );
  }

  get DiscountCurve() {
    return this.updateForm.get("DiscountingResults") as UntypedFormArray;
  }
  get ProjectionCurve() {
    return this.updateForm.get("ProjectionResults") as UntypedFormArray;
  }

  private _filterCurves(value: string): CurveResult[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.curveTypes.filter((x) =>
        x.Name.toLowerCase().includes(filterValue)
      );
    }
  }

  displayFn(e: CurveResult): string | undefined {
    return e.Name;
  }

  resetCurves(idx) {
    this.updateForm
      .get(`DiscountingResults.${idx}._searchDiscountingCurve`)
      .patchValue("");
  }
  resetProjectionCurves(idx) {
    this.updateForm
      .get(`ProjectionResults.${idx}._searchProjectionCurve`)
      .patchValue("");
  }

  AddDiscountItem(element) {
    const discountItem = this.fb.group({
      ID: element?.ID || 0,
      BondCurveResultID: [this.data?.element?.ID || 0, [ServerValidation]],
      Currency: [element?.Currency, [ServerValidation]],
      Issuer: [element?.Issuer, [ServerValidation]],
      DiscountingCurveID: [element?.DiscountingCurveID, [ServerValidation]],
      _searchDiscountingCurve: [""],
    });
    discountItem.get("_searchDiscountingCurve").setValue({
      Name: element?.DiscountingCurve?.Name || "",
    });
    this.filteredDiscountingCurves.push(
      discountItem.get("_searchDiscountingCurve").valueChanges.pipe(
        startWith(""),
        map((value) => this._filterCurves(value))
      )
    );

    this.DiscountCurve.push(discountItem);
  }

  selectDiscountCurve(idx, event) {
    this.DiscountCurve.at(idx).patchValue({
      DiscountingCurveID: event.option.value.ID,
    });
  }
  selectProjectionCurve(idx, event) {
    this.ProjectionCurve.at(idx).patchValue({
      ProjectionCurveID: event.option.value.ID,
    });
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
    this.bondctService.getIssuersByFolder(this.data.folders).subscribe(
      (res: any[]) => {
        this.issuers = res;
      },
      (err) => {
        this.issuers = [];
      }
    );
    this.bondDealService.getIsinsByFolders(this.data.folders).subscribe(
      (res) => {
        this.isins = res;
      },
      (err) => {
        this.isins = [];
      }
    );
  }

  chargeFixings(): void {
    this.ProjectionCurve.clear();
    this.fixingsLoading = true;
    if (this.data.element != null) {
      this.data.element?.ProjectionResults.map((x) => {
        this.AddFixing(x);
      });
      this.fixingsLoading = false;
      this.fixingSelection = true;
    } else {
      if (this.data.CurveConfigurationType === "DealsIds") {
        this.bondctService
          .getFixingsByDealIds(this.data.deals.map((x) => x.ExternalID))
          .subscribe((res) => {
            res.map((fixing) => {
              this.AddFixing({ Fixing: fixing });
            });
            this.fixingsLoading = false;
            this.fixingSelection = true;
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
  }

  AddFixing(item) {
    const fixingItem = this.fb.group({
      ID: item.ID || 0,
      BondCurveResultID: [this.data?.element?.ID || 0, [ServerValidation]],
      Fixing: [
        { value: item.Fixing || null, disabled: true },
        [ServerValidation],
      ],
      ProjectionCurveID: [item.ProjectionCurveID || null, [ServerValidation]],
      _searchProjectionCurve: [""],
    });
    fixingItem.get("_searchProjectionCurve").setValue({
      Name: item?.ProjectionCurve?.Name || "",
    });
    this.filteredProjectionCurves.push(
      fixingItem.get("_searchProjectionCurve").valueChanges.pipe(
        startWith(""),
        map((value) => this._filterCurves(value))
      )
    );
    this.ProjectionCurve.push(fixingItem);
  }

  createDiscount() {
    this.AddDiscountItem({
      DiscountingCurveID: this.data?.element?.DiscountingCurveID || null,
      DiscountingCurve: this.data?.element?.DiscountingCurve || null,
    });
    /* this.DiscountCurve.push(
      this.fb.group({
        DiscountingCurveID: this.data?.element?.DiscountingCurveID || null,
      })
    ); */
  }

  submitToWizard(): void {
    const rawFormValue = this.updateForm.getRawValue();
    this.dialogRef.close({
      status: DialogResponseStatus.Success,
      data:
        this.data?.CurveConfigurationType === "Folder"
          ? {
              ...rawFormValue,
              SpecificIsins: this.selectedIsins.map((x) => {
                const isisToUpdate = this.isinsToUpdate.find(
                  (i) => i.Isin === x
                );
                return isisToUpdate || { Isin: x };
              }),
            }
          : {
              ID: rawFormValue.ID,
              DiscountingCurveID:
                this.DiscountCurve.at(0).value.DiscountingCurveID,
              ProjectionResults: this.ProjectionCurve.getRawValue(),
            },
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

  // Autocomplete filtering method
  selectedIsins = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  @ViewChild("IsinInput") isinInput: ElementRef<HTMLInputElement>;

  private _filterIsins(value: any): any[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.isins
        .filter((x) => !this.selectedIsins.includes(x))
        .filter((x) => x.toLowerCase().includes(filterValue));
    } else {
      this.updateForm.patchValue({
        SpecificBonds: value,
      });
    }
  }
  selected(event: MatAutocompleteSelectedEvent): void {
    this.selectedIsins.push(event.option.viewValue);
    this.isinInput.nativeElement.value = "";
    this.searchIsinControl.setValue(null);
  }
  resetIsins() {
    this.searchIsinControl.patchValue("");
  }
  removeIsin(isin): void {
    const index = this.selectedIsins.indexOf(isin);

    if (index >= 0) {
      this.selectedIsins.splice(index, 1);
    }
  }
  add(event: MatChipInputEvent): void {
    const value = (event.value || "").trim();
    // Add our fruit
    if (value) {
      this.selectedIsins.push(value);
    }
    this.searchIsinControl.setValue(null);
  }

  //Errors state from wizard
  loadErrorState() {
    this.data.errors.map((e) => {
      const key = e.key.replace("[", ".").replace("]", "");
      console.info(key);
      this.updateForm.get(key).setErrors({
        ServerValidation:true,
      });
    });
  }
}
