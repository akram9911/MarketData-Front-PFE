import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EquityService } from '../../../services/equity.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { takeUntil } from 'rxjs/operators';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';

@Component({
  selector: 'app-cancel',
  templateUrl: './cancel.component.html',
  styleUrls: ['./cancel.component.scss']
})
export class CancelComponent extends TerminateComponent implements OnInit{
  _editForm: FormGroup<{
    Motif: FormControl<string | null>;
  }>;
  errors: any;
  constructor(
    public dialogRef: MatDialogRef<CancelComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {super();}

  ngOnInit() {
    this._editForm=this._fb.group({
      Motif:new FormControl<string | null>(null,Validators.required)
    })
  }

  confirm() {  
    console.log(this.data.id);
let motif:string=this._editForm.getRawValue().Motif;
    this._equityService.CancelStatus(motif,this.data.id)
    .pipe(takeUntil(this._destroyed$))
    .subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success
        } as DialogResponse);
      },
      (err) => {
        this.matchErrorsWithFormControls(err);
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
  protected flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
  matchErrorsWithFormControls( err:any) {
    this.errors = err.message;
    Object.keys(this.errors).map((key) => {
     if (
        [
          "Motif",
        ].includes(key)
      ) {
        this._editForm.controls["Motif"].setErrors({
          ServerValidation: true,
        });
      }
    });
    this._cdr.detectChanges();
  }
}
