import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { forkJoin } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { HolidaysRule } from "../../../models/holiday-rule.model";
import { HolidayService } from "../../../services/holiday.service";
import { HolidaysRuleService } from "../../../services/holidays-rule.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  holidayRule: HolidaysRule;
  loading = true;
  errors;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService: HolidaysRuleService,
    private _holidayService: HolidayService
  ) {}

  ngOnInit() {
    this._holidayRuleService.GetById(this.data.ID).subscribe(
      (res) => {
        this.holidayRule = res;
        this.loading = false;
      },
      (err) => {
        this.loading = false;
        this.errors = err;
      }
    );
  }

  delete() {
    const obs = [];
    this.holidayRule.Holidays.map((x) => {
      obs.push(this._holidayService.Delete(x.ID));
    });
    forkJoin(obs).subscribe(
      (res) => {
        this._holidayRuleService.Delete(this.data.ID).subscribe(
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
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
