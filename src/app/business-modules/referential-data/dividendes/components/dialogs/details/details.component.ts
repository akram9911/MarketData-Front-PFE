import { Component, Inject, OnInit } from '@angular/core';
import { Dividende } from '../../../models/dividende.model';
import { DividendeService } from '../../../services/dividende.service';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent extends TerminateComponent implements OnInit{
  detaille: Dividende;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dividendeService: DividendeService
  ) {
    super();
  }
  ngOnInit() {
    this.detaille = new Dividende();
    this._dividendeService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.detaille = res;
      });
     
  }
  onNoClick() {
    this.dialogRef.close();
  }
}
