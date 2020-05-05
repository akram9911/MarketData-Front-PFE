import { Component, OnInit, Inject } from '@angular/core';
import { EquityService } from '../../services/equity.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Equity } from '../../models/equity.model';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {

  detailedAction : Equity

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService,
  ) {}

  ngOnInit() {
    this.detailedAction = new Equity()
    this._equityService.GetById(this.data.element.ID).subscribe(res => {
      this.detailedAction = res
    })
  }

  onNoClick() {
    this.dialogRef.close();
  }

}
