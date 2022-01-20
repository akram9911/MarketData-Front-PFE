import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Observable } from "rxjs";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { FixingService } from "../../../../services/fixing.service";
import { CurveTypeConfigService } from "../../../curve-type-config/services/curve-type-config.service";
import { SwapFixing } from "../../models/swap-fixing.model";
import { SwapFixingService } from "../../services/swap-fixing.service";

@Component({
  selector: "app-swap-fixing",
  templateUrl: "./swap-fixing.component.html",
  styleUrls: ["./swap-fixing.component.scss"],
})
export class SwapFixingComponent implements OnInit {
  swapFixings = [];
  displayedColumns = ["CurveTypeConfig", "Fixing", "Operations"];
  errors;

  newSwapFixing = {
    ID: null,
    CurveTypeConfigID: "",
    FixingID: "",
  };

  fixings = [];
  curveTypes = [];
  constructor(
    private swapFixingService: SwapFixingService,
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
    this.swapFixingService.GetAll().subscribe(
      (res) => {
        this.swapFixings = res;
      },
      (err) => {
        this.swapFixings = [];
      }
    );
  }

  fillLists(): void {
    this.fixingService.GetAll().subscribe((res) => (this.fixings = res));
    this.curveTypeService.GetAll().subscribe((res) => (this.curveTypes = res));
  }

  AddBondFixing(): void {
    if (
      this.newSwapFixing.CurveTypeConfigID !== "" &&
      this.newSwapFixing.FixingID !== ""
    ) {
      console.log(this.newSwapFixing);

      let obs: Observable<SwapFixing>;
      obs =
        this.newSwapFixing.ID == null
          ? this.swapFixingService.Add(this.newSwapFixing)
          : this.swapFixingService.Update(
              this.newSwapFixing.ID,
              this.newSwapFixing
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
          service: this.swapFixingService,
        },
      })
      .afterClosed()
      .subscribe((res) => {
        this.getAll();
      });
  }

  Update(element) {
    this.newSwapFixing = {
      ID: element.ID,
      CurveTypeConfigID: element.CurveTypeConfigID,
      FixingID: element.FixingID,
    };
  }
}
