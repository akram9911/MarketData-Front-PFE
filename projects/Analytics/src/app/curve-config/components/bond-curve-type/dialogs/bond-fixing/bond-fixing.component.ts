import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { Observable } from "rxjs";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { isThisTypeNode } from "typescript";
import {
  CurveConfigCountryMap,
  CurveConfigCurrencyMap,
  CurveConfigTenorMap,
  CurveTypeMap,
} from "../../../../common/enums";
import { FixingService } from "../../../../services/fixing.service";
import { CurveTypeConfigService } from "../../../curve-type-config/services/curve-type-config.service";
import { BondFixingConfig } from "../../models/bond-fixing-config.model";
import { BondFixingService } from "../../services/bond-fixing.service";

@Component({
  selector: "app-bond-fixing",
  templateUrl: "./bond-fixing.component.html",
  styleUrls: ["./bond-fixing.component.scss"],
})
export class BondFixingComponent implements OnInit {
  bondFixing = [];
  displayedColumns = ["CurveTypeConfig", "Fixing", "Operations"];
  errors;

  newBondFixing = {
    ID: null,
    CurveTypeConfigID: "",
    FixingID: "",
  };

  fixings = [];
  curveTypes = [];
  constructor(
    private bondFixingService: BondFixingService,
    private fixingService: FixingService,
    private curveTypeService: CurveTypeConfigService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getAll();
    this.fillLists();
  }

  getAll(): void {
    this.bondFixingService.GetAll().subscribe(
      (res) => {
        this.bondFixing = res;
      },
      (err) => {
        this.bondFixing = [];
      }
    );
  }

  fillLists(): void {
    this.fixingService.GetAll().subscribe((res) => (this.fixings = res));
    this.curveTypeService.GetAll().subscribe((res) => (this.curveTypes = res));
  }

  AddBondFixing(): void {
    if (
      this.newBondFixing.CurveTypeConfigID !== "" &&
      this.newBondFixing.FixingID !== ""
    ) {
      console.log(this.newBondFixing);

      let obs: Observable<BondFixingConfig>;
      obs =
        this.newBondFixing.ID == null
          ? this.bondFixingService.Add(this.newBondFixing)
          : this.bondFixingService.Update(
              this.newBondFixing.ID,
              this.newBondFixing
            );
      obs.subscribe(
        (res) => {
          this.getAll();
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }

  Delete(element) {
    this.dialog
      .open(DeleteComponent, {
        data: {
          id: element.ID,
          service: this.bondFixingService,
        },
      })
      .afterClosed()
      .subscribe((res) => {
        this.getAll();
      });
  }

  Update(element) {
    this.newBondFixing = {
      ID: element.ID,
      CurveTypeConfigID: element.CurveTypeConfigID,
      FixingID: element.FixingID,
    };
  }
}
