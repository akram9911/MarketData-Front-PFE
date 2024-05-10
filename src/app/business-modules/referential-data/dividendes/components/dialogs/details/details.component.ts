import { Component, Inject, OnInit } from '@angular/core';
import { Dividende } from '../../../models/dividende.model';
import { DividendeService } from '../../../services/dividende.service';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { takeUntil } from 'rxjs/operators';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent extends TerminateComponent implements OnInit{
  detaille: Dividende;
  forValidate: boolean;
  errors: any;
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
      if(this.data.forValidate){
        this.forValidate=true;
      }else{
        this.forValidate=false;
      }
     
  }
  onNoClick() {
    this.dialogRef.close();
  }
  onValidate(){
    this._dividendeService
    .validateStatus(this.data.element.ID)
    .pipe(takeUntil(this._destroyed$))
    .subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      (err) => {
        this.errors = err.message;
      }
    );
  }
  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
}
