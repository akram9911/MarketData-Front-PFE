import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { BasicServiceFactory } from '../../services/basic-factory';
import { BasicService } from '../../services/basic.service';
import { BasicModel } from '../../../common/models/basic-model.model';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {

  _basicService : BasicService
  _basicElement : BasicModel
  errors



  constructor(public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory,
    ) { }

  ngOnInit() {
    this._basicService = this._serviceFactory.Get(this.data.type)
    this._basicElement = new BasicModel()
  }

  submit(){
    this._basicService.Add(this._basicElement).subscribe(res => {
      this.dialogRef.close({
        status : DialogResponseStatus.Success,
        message : "Elément créé avec succès"
      });
    },
    err => {
      this.errors = err;
    })
  }


  onNoClick(){
    this.dialogRef.close(null);
  }

}
