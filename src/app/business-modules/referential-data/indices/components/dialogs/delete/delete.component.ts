import { Component, Inject, OnInit } from '@angular/core';
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from '@angular/material/legacy-dialog';
import { IndiceService } from '../../../services/indice.service';
import { takeUntil } from 'rxjs/operators';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';

@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.scss']
})
export class DeleteComponent extends TerminateComponent implements OnInit {

  errors;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _indiceService: IndiceService
  ) {
    super();
  }

  ngOnInit() {
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  delete() {   
          this._indiceService.Delete(this.data.ID).pipe(takeUntil(this._destroyed$)).subscribe(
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
