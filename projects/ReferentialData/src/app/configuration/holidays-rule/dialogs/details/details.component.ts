import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { HolidayRule } from '../../models/holiday-rule.model';
import { HolidaysRuleService } from '../../services/holidays-rule.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {

  holidayRule : HolidayRule
  constructor( public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService : HolidaysRuleService) { }

  ngOnInit() {
    this._holidayRuleService.GetById(this.data.ID).subscribe(res => {
      this.holidayRule = res
    })
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
