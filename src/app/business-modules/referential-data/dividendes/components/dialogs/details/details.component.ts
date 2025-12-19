import { Component, Inject, OnInit } from '@angular/core';
import { Dividende } from '../../../models/dividende.model';
import { DividendeService } from '../../../services/dividende.service';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { takeUntil } from 'rxjs/operators';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import * as saveAs from 'file-saver';
import { DividendeTermSheet } from '../../../models/dividende-term-sheet.model';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent extends TerminateComponent implements OnInit{
  detaille: Dividende;
  forValidate: boolean;
  errors: any;
  termSheets: DividendeTermSheet[] = [];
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
        this._dividendeService
              .getTermsheets(this.detaille.ID)
              .pipe(takeUntil(this._destroyed$))
              .subscribe(
                (res) => {
                  this.termSheets = res;
                },
                (err) => {
                  this.termSheets = [];
                }
              );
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

  Download(file, filename) {
    const byteCharacters = atob(file);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray]);
    saveAs(blob, filename);
  }
}
