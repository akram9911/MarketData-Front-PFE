import { Component, OnInit, Inject } from '@angular/core';
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from '@angular/material/legacy-dialog';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { Indice } from '../../../models/indice.model';
import { IndiceService } from '../../../services/indice.service';
import { takeUntil } from "rxjs/operators";

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent extends TerminateComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Indice,
    private _indiceService: IndiceService) {
    super();
  }
  public selectedIndice: Indice;
  ngOnInit(): void {
    this._indiceService
      .GetById(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.selectedIndice = res;

      
      });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
