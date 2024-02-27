import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BondService } from "../../../services/bond.service";
import { forkJoin, Observable, of } from "rxjs";
import { CashflowService } from "../../../services/cashflow.service";
import { BondOptionService } from "../../../services/bond-option.service";
import { BondConvertibilityOptionService } from "../../../services/bond-convertibility-option.service";
import { BondEuropeanOption } from "../../../models/bond-european-option.model";
import { BondCashFlows } from "../../../models/bond-cashflow.model";
import { BondConvertibilityOptions } from "../../../models/bond-convertibility-options.model";
import { mergeMap, catchError } from "rxjs/operators";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  errors;
  deleteAttached = false;

  bondOptions: BondEuropeanOption[] = [];
  cashflows: BondCashFlows[] = [];
  bondConvertibilityOptions: BondConvertibilityOptions[] = [];

  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bondService: BondService,
    private _cashflowService: CashflowService,
    private _bondOptionservice: BondOptionService,
    private _bondCoptionService: BondConvertibilityOptionService
  ) {}

  ngOnInit() {
    forkJoin([
      this._bondService.getBondCashFlows(this.data.ID).pipe(
        catchError((err) => {
          return of([]);
        })
      ),
      this._bondService.getBondConvertibilityOptions(this.data.ID).pipe(
        catchError((err) => {
          return of([]);
        })
      ),
      this._bondService.getBondOptions(this.data.ID).pipe(
        catchError((err) => {
          return of([]);
        })
      ),
    ]).subscribe((res) => {
      this.cashflows = res[0];
      this.bondConvertibilityOptions = res[1];
      this.bondOptions = res[2];
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  delete() {
    if (this.deleteAttached) {
      const obs: Observable<any>[] = [];
      this.cashflows.map((x) => {
        obs.push(this._cashflowService.Delete(x.ID));
      });

      this.bondConvertibilityOptions.map((x) => {
        obs.push(this._bondCoptionService.Delete(x.ID));
      });

      this.bondOptions.map((x) => {
        obs.push(this._bondOptionservice.Delete(x.ID));
      });

      obs.push(of(1)); // cheating tip, see add dialog (Validate)

      forkJoin(obs).subscribe(
        (res) => {
          this._bondService.Delete(this.data.ID).subscribe(
            (res) => {
              this.dialogRef.close({
                status: DialogResponseStatus.Success,
              } as DialogResponse);
            },
            (err) => {
              this.errors = err;
            }
          );
        },
        (err) => {
          this.errors = err;
        }
      );
    } else {
      this._bondService.Delete(this.data.ID).subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }
}
