import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { HolidayRecurrence } from "../../../../../common/enums/holiday-recurrence.enum";
import { HolidayRule, HolidaysRule } from "../../../models/holiday-rule.model";
import { HolidaysRuleService } from "../../../services/holidays-rule.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  holidayRule: HolidaysRule;

  hc = HolidayRecurrence;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService: HolidaysRuleService
  ) {}

  ngOnInit() {
    this._holidayRuleService.GetById(this.data.ID).subscribe((res) => {
      this.holidayRule = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
