import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BasicServiceFactory, BasicTypes } from "../../../services/basic-factory";
import { BasicService, BondSubClassService, IndexationsService } from "../../../services/basic.service";
import { BasicTypeGetterService } from "../../../services/basic-type-getter.service";
import { BasicModel } from "../../../../common/models/basic-model.model";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { BondSubClass, Indexation, Currency, DayCount, StockExchange, Frequency, Calendar } from "../../../../common/models/common-models.model";
import { Tenor } from "../../../../Tenors/models/tenor.model";
import { TenorService } from "../../../../Tenors/services/tenor.service";
import { IndexationTenorService } from "../../../../IndexationTenor/services/indexationTenor.service";
import { IndexationTenor } from "../../../../IndexationTenor/models/indexationTenor.model";
import {UntypedFormControl } from '@angular/forms';
export const ASSETSUBCLASS_CATEGORIES  = ['Bond', 'Equity','OPCVM']
@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent extends TerminateComponent implements OnInit {
  _basicService: BasicService;
  _basicElement;
  _tenorsSelected;
  basicTypes = BasicTypes;
  errors;
  currencies: Currency[] = [];
  dayCounts : DayCount[] = [];
  stockExchanges : StockExchange[] = [];
  publishFrequencies : Frequency[] = [];
  calendars : Calendar[] = [];
  couponFrequencies : Frequency[] = [];
  tenors : Tenor[] = [];
  categories = ASSETSUBCLASS_CATEGORIES

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory,
    private _bondSubClassService: BondSubClassService,
    private _indexationsService : IndexationsService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _tenorService: TenorService,
    private _indexationTenorService : IndexationTenorService
  ) {
    super();
  }

  ngOnInit() {
    if(this.data.type === this.basicTypes.BondSubClass){
      this._basicElement = new BondSubClass();
    }if (this.data.type === this.basicTypes.Indexations){
      this._basicElement = new Indexation();
      this._tenorsSelected = new UntypedFormControl('');
      this.fillLists();
    }
    else{
      this._basicService = this._serviceFactory.Get(this.data.type);
      this._basicElement = new BasicModel();
    }
  }

  fillLists(): void {
    this._tenorService.GetAll()
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.tenors = res;
    });
    this._basicTypeGetterService
    .getAll(BasicTypes.Currencies)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.currencies = res;
    });
    this._basicTypeGetterService
    .getAll(BasicTypes.DayCount)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.dayCounts = res;
    });
    this._basicTypeGetterService
    .getAll(BasicTypes.StockExchange)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.stockExchanges = res;
    });
    this._basicTypeGetterService
    .getAll(BasicTypes.Frequency)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.publishFrequencies = res;
    });
    this._basicTypeGetterService
    .getAll(BasicTypes.Calendar)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.calendars = res;
    });
    this._basicTypeGetterService
    .getAll(BasicTypes.Frequency)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.couponFrequencies = res;
    });
  }

  submit() {
    if(this.data.type === this.basicTypes.BondSubClass){
      this._bondSubClassService
      .Add(this._basicElement as BondSubClass)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément créé avec succès",
          });
        },
        (err) => {
          this.errors = err.message;
        }
      );
    }else  if(this.data.type === this.basicTypes.Indexations){
      this._indexationsService
      .Add(this._basicElement as Indexation)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (indexation) => {
            this._indexationTenorService
              .AddItems(this.getCompositionLinks(indexation.ID))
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
            });
    }
    else{
      this._basicService
      .Add(this._basicElement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément créé avec succès",
          });
        },
        (err) => {
          this.errors = err.message;
        }
      );
    }

  }

  onNoClick() {
    this.dialogRef.close(null);
  }

  getCompositionLinks(indexationID: number): IndexationTenor[] {
    return this._tenorsSelected.value.map((tenor) => {
      return new IndexationTenor(indexationID,tenor.ID);
    });
  }
}
