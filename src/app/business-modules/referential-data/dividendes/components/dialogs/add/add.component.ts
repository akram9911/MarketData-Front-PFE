import {  Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DividendeService } from '../../../services/dividende.service';
import { AssetClassDividendeEnum,  VALIDATION_STATUS } from 'src/app/business-modules/referential-data/common/enums/common-eums.enum';
import { Observable } from 'rxjs';
import {  map,  takeUntil } from 'rxjs/operators';
import { DividendeDto } from '../../../models/search/dividende-dto.model';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { AssetClassesService } from 'src/app/business-modules/referential-data/basic/services/basic.service';
import { AssetClass } from 'src/app/business-modules/referential-data/common/models/common-models.model';
import { DividendeDataComponent } from '../dividende-data/dividende-data.component';
import { Dividende } from '../../../models/dividende.model';




@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent extends TerminateComponent implements OnInit {
  @ViewChild('child') child: DividendeDataComponent;
  dividendeData: Observable<Dividende>;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dividendeService: DividendeService,
    private _assetClassesService: AssetClassesService,
  ) {
    super();
  }
  ngOnInit() {

    this.dividendeData = this._assetClassesService
      .GetByShortName(AssetClassDividendeEnum.DIVIDENDE)
      .pipe(map(e => this.initData(e))).pipe(takeUntil(this._destroyed$));

    //dividende.AssetClassID=default value
    /*let subject:Subject<Dividende>=new Subject();
    subject.next(dividende);
    this.dividendeData=subject.asObservable().pipe(takeUntil(this._destroyed$));*/
  }
  private initData(assetClass: AssetClass): Dividende {
    let dividende: Dividende = new Dividende();
    dividende.ValidationStatusID=VALIDATION_STATUS.NEW;
    dividende.AssetClass = assetClass; 
    dividende.AssetClassID=assetClass?.ID;
    return dividende;
  }
  protected submit(dividendeDto: DividendeDto) {
    this._dividendeService
      .Add(dividendeDto)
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
