import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { ChangeDetectorRef, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { BasicTypeGetterService } from '../../../basic/services/basic-type-getter.service';
import { FrequencyService, MarketTypeService, QuotationModesService, StockExchangeService } from '../../../basic/services/basic.service';
import { NatureIndiceService, SecteurIndiceService, TypeIndiceService } from '../../../entities/services/entity.service';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { ServerValidation } from 'src/app/core/forms/validators/custom-validators';
import { IndiceService } from '../../services/indice.service';
import { BasicModel } from '../../../common/models/basic-model.model';
import { Indice } from '../../models/indice.model';
import { takeUntil } from 'rxjs/operators';
import { BasicTypes } from '../../../basic/services/basic-factory';
import { TypeCompoIndice, TypeCompoIndiceMap } from '../../../common/enums/common-eums.enum';
import { Equity } from '../../../actions/models/equity.model';
import { Observable } from 'rxjs';
import { EquityService } from '../../../actions/services/equity.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
})
export class AddComponent extends TerminateComponent implements OnInit {
  _addForm: FormGroup;
  _generalGroup: FormGroup;
  _compoGroup: FormGroup;
  _otherGroup: FormGroup;
  errors: any;

  indices: Indice[] = [];
  secteursIndices: BasicModel[] = [];
  naturesIndices: BasicModel[] = [];
  typesIndices: BasicModel[] = [];
  devises: BasicModel[] = [];
  marketTypes: BasicModel[] = [];
  stockExchanges: BasicModel[] = [];
  quotationModes: BasicModel[] = [];
  frequency: BasicModel[] = [];

  selectedIsins = {
    Equities: [],
  };


  @ViewChild("stepper") stepper: MatStepper;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _indiceService: IndiceService,
    private _secteurIndiceService: SecteurIndiceService,
    private _typeIndiceService: TypeIndiceService,
    private _natureIndiceService: NatureIndiceService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _marketTypeService: MarketTypeService,
    private _stockExchangeService: StockExchangeService,
    private _quotationModesService: QuotationModesService,
    private _frequencyService: FrequencyService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }


  ngOnInit(): void {
    this.fillLists();
    this._generalGroup = this._fb.group({
      ISIN: ["", [Validators.required, ServerValidation]],
      ReutersCode: ["", [ServerValidation]],
      TICKER: ["", [ServerValidation]],
      Devise: ["", [Validators.required, ServerValidation]],
      CodeMnemonique: ["", [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      LongName: ["", [ServerValidation]],
      ZoneGeographique: ["", [ServerValidation]],
      TypeMarche: ["", [ServerValidation]],
      Secteur: ["", [ServerValidation]],
      ValeurBase: ["", [ServerValidation]],
      TypeIndice: ["", [Validators.required, ServerValidation]],
      NatureIndice: ["", [Validators.required, ServerValidation]],
      PlaceFinanciere: ["", [Validators.required, ServerValidation]],
      Gestionnaire: ["", [ServerValidation]],
      FacteurPlafonnement: ["", [Validators.required, ServerValidation]],
      FrequenceRevisionComposition: ["", [ServerValidation]],
      SUPERVISEUR: ["", [ServerValidation]],
      QuotationMode: ["", [ServerValidation]],
      IndiceSousJacent: ["", [ServerValidation]]

    });
    /*this._compoGroup = this._fb.group({
      ISIN: ["", [Validators.required, ServerValidation]],
      poids: ["", [ServerValidation]],
      NombreTitres: ["", [ServerValidation]],
      cours: ["", [ServerValidation]],
      facteurFlottant: ["", [ServerValidation]],
      DateIntégration: ["", [Validators.required, ServerValidation]],
      statut: ["", [Validators.required, ServerValidation]]

    });*/
    this._addForm = this._fb.group({
      general: this._generalGroup,
      compo: this._fb.array([])//this._compoGroup,

      // other: this._otherGroup,
    });
  }
  fillLists() {
    this._indiceService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indices = res;
      });
    this._secteurIndiceService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.secteursIndices = res;
      });
    this._typeIndiceService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.typesIndices = res;
      });
    this._natureIndiceService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.naturesIndices = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Currencies)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.devises = res;
      });
    this._marketTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.marketTypes = res;
      });
    this._stockExchangeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res;
      });
    this._quotationModesService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationModes = res;
      });
    this._frequencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.frequency = res;
      });

  }
  get CompoIndice() {
    return this._addForm.controls.compo as FormArray;
  }
  selectIsinAction(isin: any, i: number): void {

    this.CompoIndice.at(i).patchValue({
      ActionID: isin.ID,
      ISIN: isin.Isin
    });
    this.selectedIsins.Equities.push(isin.Isin);

  }

  submit() {

  }

  valider() {

  }
  onNoClick() {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
  addAction() {
    this.addCompoIndice(TypeCompoIndice.Action);

  }
  addIndice() {
    this.addCompoIndice(TypeCompoIndice.Indice);

  }
  get TypeCompoIndice() {
    return TypeCompoIndice.Indice
  }
  get TypeCompoAction() {
    return TypeCompoIndice.Action
  }
  private addCompoIndice(typeCompo: TypeCompoIndice) {
    this.CompoIndice.push(
      this._fb.group({
        typeCompoID: [typeCompo, []],
        typeCompo: [TypeCompoIndiceMap.get(typeCompo), []],
        ActionID: [, [ServerValidation]],
        IndiceID: [, [ServerValidation]],
        ISIN: ["", [Validators.required, ServerValidation]],
        Poids: ["", [ServerValidation]],
        NombreTitres: ["", [ServerValidation]],
        Cours: ["", [ServerValidation]],
        FacteurFlottant: ["", [ServerValidation]],
        DateIntegration: ["", [Validators.required, ServerValidation]],
        Statut: ["", [Validators.required, ServerValidation]]

      })
    );
  }
  deleteCompo(i: number) {
    this.CompoIndice.removeAt(i);
  }
}
