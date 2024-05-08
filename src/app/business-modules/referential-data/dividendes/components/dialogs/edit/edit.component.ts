import {  Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DividendeService } from '../../../services/dividende.service';

import { Observable } from 'rxjs';
import {  takeUntil } from 'rxjs/operators';
import { DividendeDto } from '../../../models/search/dividende-dto.model';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { Dividende } from '../../../models/dividende.model';
import { DividendeDataComponent } from '../dividende-data/dividende-data.component';


@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent extends TerminateComponent implements OnInit {
  @ViewChild('child') child: DividendeDataComponent;
  dividendeData: Observable<Dividende>;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dividendeService: DividendeService,

  ) {
    super();
  }
  ngOnInit() {
    this.dividendeData = this._dividendeService.GetById(this.data.element.ID).pipe(takeUntil(this._destroyed$));
  }

  protected submit(dividendeDto: DividendeDto) {
    this._dividendeService
      .Edit(dividendeDto, this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success
          } as DialogResponse);
        },
        (err) => {
          this.child.matchErrorsWithFormControls(err);
        }
      );
  }

  protected onNoClick() {
    this.dialogRef.close();
  }


}
