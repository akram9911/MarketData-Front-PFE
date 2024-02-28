import { Component, OnInit, Inject } from "@angular/core";
import { BasicServiceFactory, BasicTypes } from "../../../services/basic-factory";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BasicService, BondSubClassService, IndexationsService } from "../../../services/basic.service";
import { BasicModel } from "../../../../common/models/basic-model.model";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { BondSubClass, Indexation, Currency, DayCount, StockExchange, Frequency, Calendar } from "../../../../common/models/common-models.model";
import { ASSETSUBCLASS_CATEGORIES } from "../add/add.component";
import { BasicTypeGetterService } from "../../../services/basic-type-getter.service";
import { Tenor } from "../../../../Tenors/models/tenor.model";
import { TenorService } from "../../../../Tenors/services/tenor.service";
import { IndexationTenorService } from "../../../../IndexationTenor/services/indexationTenor.service";
import { IndexationTenor } from "../../../../IndexationTenor/models/indexationTenor.model";
import {UntypedFormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatLegacySelectModule as MatSelectModule} from '@angular/material/legacy-select';
import {MatLegacyFormFieldModule as MatFormFieldModule} from '@angular/material/legacy-form-field';
@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent extends TerminateComponent implements OnInit {
  _basicElement : any;
  _basicService: BasicService;
  basicTypes = BasicTypes;
  _tenorsSelected;
  tenors : Tenor[] = [];
  categories = ASSETSUBCLASS_CATEGORIES;
  currencies: Currency[] = [];
  dayCounts : DayCount[] = [];
  stockExchanges : StockExchange[] = [];
  publishFrequencies : Frequency[] = [];
  calendars : Calendar[] = [];
  couponFrequencies : Frequency[] = [];
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory,
    private _bondSubClassService : BondSubClassService,
    private _indexationsService : IndexationsService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _tenorService: TenorService,
    private _indexationTenorService : IndexationTenorService
  ) {
    super();
  }

  ngOnInit() {
    if (this.data.type === this.basicTypes.BondSubClass) {
      this._bondSubClassService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._basicElement = res;
        console.log(this._basicElement)
      });
    } else if (this.data.type === this.basicTypes.Indexations){
      this._indexationsService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._basicElement = res;
        this._tenorsSelected = new UntypedFormControl('');
        console.log(this._basicElement)
      });
      this.fillLists();
    }
    else {
      this._basicService = this._serviceFactory.Get(this.data.type);
      this._basicService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._basicElement = res;
      });
    }

  }

  fillLists(): void {
    this._tenorService.GetAll()
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.tenors = res;
    });
    this._indexationTenorService
    .GetItems(this.data.element.ID)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      let item : number[] = [];
      let tenorSelection : Tenor[] = [];
      res.map(({TenorID}) => item.push(TenorID));
      this.tenors.map((tenor) => {
        if(item.includes(tenor.ID))
        {
          tenorSelection.push(tenor);
        }
     });
     this._tenorsSelected.setValue(tenorSelection);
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
    if (this.data.type === this.basicTypes.BondSubClass) {
      this._bondSubClassService
      .Update(this._basicElement.ID, this._basicElement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément modifié avec succès",
          });
        },
        (err) => {
          this.errors = err.message;
        }
      );
    }else if (this.data.type === this.basicTypes.Indexations) {
      this._indexationsService
      .Update(this._basicElement.ID, this._basicElement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (indexation) => {
          this._indexationTenorService
            .UpdateItems(this.getCompositionLinks(this._basicElement.ID))
            .subscribe(
              (res) => { 
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                });
              },
              (err) => {
                this.errors = err.message;
              }
            );
          });
    }
    else{
      this._basicService
      .Update(this._basicElement.ID, this._basicElement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément modifié avec succès",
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

  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
}
