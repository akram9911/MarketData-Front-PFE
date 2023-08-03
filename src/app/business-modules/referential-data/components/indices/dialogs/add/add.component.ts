import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { ChangeDetectorRef, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { BasicTypeGetterService } from '../../../basic/services/basic-type-getter.service';
import { FrequencyService, MarketTypeService, QuotationModesService, StockExchangeService } from '../../../basic/services/basic.service';
import { NatureIndiceService, SecteurIndiceService, TypeIndiceService } from '../../../entities/services/entity.service';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { ServerValidation } from 'src/app/core/forms/validators/custom-validators';
import { IndiceService } from '../../services/indice.service';
import { BasicModel } from '../../../common/models/basic-model.model';
import { Indice } from '../../models/indice.model';
import { takeUntil } from 'rxjs/operators';
import { BasicTypes } from '../../../basic/services/basic-factory';
import { StatutMap, TypeCompoIndice, TypeCompoIndiceMap } from '../../../common/enums/common-eums.enum';
import { Equity } from '../../../actions/models/equity.model';
import { Observable, forkJoin, of } from 'rxjs';
import { EquityService } from '../../../actions/services/equity.service';
import { IndiceDto } from '../../models/indice-dto.model';
import { CompoIndiceDto } from '../../models/compo-indice-dto.model';
import { SHORTDATE } from 'src/app/core/common';
import { CompoIndiceService } from '../../services/compo-indice.service';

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
  errors: any;

  // submit Bond
  createdFlag = false;
  createdIndice: Indice;

  // validations flags and props
  validationResponse: any;

  loading = false;

  secteursIndices: BasicModel[] = [];
  naturesIndices: BasicModel[] = [];
  typesIndices: BasicModel[] = [];
  devises: BasicModel[] = [];
  marketTypes: BasicModel[] = [];
  stockExchanges: BasicModel[] = [];
  quotationModes: BasicModel[] = [];
  frequency: BasicModel[] = [];

  statutCompo=StatutMap;//enum

  selectedIsins = {
    Equities: [],
    Indices: []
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
    private _compoIndiceService:CompoIndiceService,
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
      DeviseID: ["", [Validators.required, ServerValidation]],
      CodeMnemonique: ["", [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      LongName: ["", [ServerValidation]],
      ZoneGeographique: ["", [ServerValidation]],
      TypeMarcheID: ["", [ServerValidation]],
      SecteurID: ["", [ServerValidation]],
      ValeurBase: ["", [ServerValidation]],
      TypeIndiceID: ["", [Validators.required, ServerValidation]],
      NatureIndiceID: ["", [Validators.required, ServerValidation]],
      PlaceFinanciereID: ["", [Validators.required, ServerValidation]],
      Gestionnaire: ["", [ServerValidation]],
      FacteurPlafonnement: ["", [Validators.required, ServerValidation]],
      FrequenceRevisionCompositionID: ["", [ServerValidation]],
      SUPERVISEUR: ["", [ServerValidation]],
      QuotationModeID: ["", [ServerValidation]],
      IndiceSousJacent: ["", [ServerValidation]],
      IndiceSousJacentID: ["", [ServerValidation]]

    });
   
    this._addForm = this._fb.group({
      general: this._generalGroup,
      compo: this._fb.array([])//this._compoGroup,

      // other: this._otherGroup,
    });
  }
  fillLists() {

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
  selectIsin(isin: any, i: number): void {
    switch (this.CompoIndice.at(i).value.typeCompoID) {
      case TypeCompoIndice.Action:
        console.log("action");
        this.CompoIndice.at(i).patchValue({
          ActionID: isin.ID,
          IndiceID: null,
          ISIN: isin.Isin
        });
        this.selectedIsins.Equities.push(isin.Isin);
        const indexI = this.selectedIsins.Indices.lastIndexOf(isin.Isin);
        if (indexI > -1) {
          this.selectedIsins.Indices.splice(indexI, 1);
        }
        break;
      case TypeCompoIndice.Indice:
        console.log("indice");
        this.CompoIndice.at(i).patchValue({
          ActionID: null,
          IndiceID: isin.ID,
          ISIN: isin.Isin
        });
        this.selectedIsins.Indices.push(isin.Isin);
        const index = this.selectedIsins.Equities.lastIndexOf(isin.Isin);
        if (index > -1) {
          this.selectedIsins.Equities.splice(index, 1);
        }
        break;
    }

  }
  selectIsinIndice(isin: any) {
    this._generalGroup.patchValue({
      IndiceSousJacent: isin.Isin,
      IndiceSousJacentID: isin.ID
    });

  }

  submit() {
    console.log(this._addForm.status);
    this.loading = true;
    this.errors = null;
    const newIndice = this.getValueFromForm();
    console.log(newIndice);
    this._indiceService
      .Add(newIndice)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.createdIndice = res;
          const newListCompoIndice = this.getCompoIndiceFromForm(this.createdIndice.ID);
          console.log(newListCompoIndice);
          const obs = [
            this._compoIndiceService.AddItems(
              newListCompoIndice
            ),
          ];
          if (obs.length === 0) {
            this.createdFlag = true;
            this.errors = null;
            this.loading = false;
          }
          forkJoin(obs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.createdFlag = true;
                this.errors = null;
                this.loading = false;
              },
              (err) => {
                this.errors = err.message;
                this.loading = false;
              }
            );
        },
        (err) => {
          this.errors = err.message;
          this.loading = false;
          this.matchErrorsWithFormControls();
        }
      );
  }
  compoIndiceValidationchangedFlag = false;
  valider() {
    if(!this.compoIndiceValidationchangedFlag){
      this.CompoIndice.valueChanges.subscribe((res) => {
        this.compoIndiceValidationchangedFlag = true;
      });
    }
    const indice = this.getValueFromForm();
    this._indiceService
    .Edit(this.createdIndice.ID, indice)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      indice.IsValid = true;

      const optionsObs: Observable<any>[] = [];
      if (this.compoIndiceValidationchangedFlag) {
        optionsObs.push(
          this._compoIndiceService.AddItems(
            this.getCompoIndiceFromForm(this.createdIndice.ID)
          )
        );
      }
      optionsObs.push(of(1)); 
      forkJoin(optionsObs)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this._indiceService.Edit(this.createdIndice.ID, indice).subscribe(
              (res) => {
                this.validationResponse = res;
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
              },
              (err) => {
                this.errors = err;
              }
            );
          },
          (err) => {
            this.errors = err;
          },
          () => {
            // complete callback in both cases (success / error) to invalidate the options flags
            this.compoIndiceValidationchangedFlag = false;
          }
        );
    });


  }
   // Form Value Getters
   getValueFromForm() :IndiceDto{
    const addFormRawValue = this._addForm.getRawValue();
    return new IndiceDto({
      Isin: addFormRawValue.general.ISIN==""?null:addFormRawValue.general.ISIN,
      ReutersCode: addFormRawValue.general.ReutersCode==""?null:addFormRawValue.general.ReutersCode,
      Ticker: addFormRawValue.general.TICKER==""?null:addFormRawValue.general.TICKER,
      CodeMnemonique: addFormRawValue.general.CodeMnemonique==""?null:addFormRawValue.general.CodeMnemonique,
      Name: addFormRawValue.general.Name==""?null:addFormRawValue.general.Name,
      LongName: addFormRawValue.general.LongName==""?null:addFormRawValue.general.LongName,
      ZoneGeographique: addFormRawValue.general.ZoneGeographique==""?null:addFormRawValue.general.ZoneGeographique,
      Gestionnaire: addFormRawValue.general.Gestionnaire==""?null:addFormRawValue.general.Gestionnaire,
      Superviseur: addFormRawValue.general.SUPERVISEUR==""?null:addFormRawValue.general.SUPERVISEUR,
      ValeurBase: addFormRawValue.general.ValeurBase==""?null:addFormRawValue.general.ValeurBase,
      FacteurPlafonnement: addFormRawValue.general.FacteurPlafonnement==""?null:addFormRawValue.general.FacteurPlafonnement,
      CurrencyID: addFormRawValue.general.DeviseID==""?null:addFormRawValue.general.DeviseID,
      QuotationModeID: addFormRawValue.general.QuotationModeID==""?null:addFormRawValue.general.QuotationModeID,
      MarketTypeID: addFormRawValue.general.TypeMarcheID==""?null:addFormRawValue.general.TypeMarcheID,
      StockExchangeID: addFormRawValue.general.PlaceFinanciereID==""?null:addFormRawValue.general.PlaceFinanciereID,
      FrequenceRevisionID: addFormRawValue.general.FrequenceRevisionCompositionID==""?null:addFormRawValue.general.FrequenceRevisionCompositionID,
      TypeIndiceID: addFormRawValue.general.TypeIndiceID==""?null:addFormRawValue.general.TypeIndiceID,
      NatureIndiceID: addFormRawValue.general.NatureIndiceID==""?null:addFormRawValue.general.NatureIndiceID,
      SecteurIndiceID:addFormRawValue.general.SecteurID==""?null:addFormRawValue.general.SecteurID,
      IndiceSousJacentID:addFormRawValue.general.IndiceSousJacentID==""?null:addFormRawValue.general.IndiceSousJacentID
    });
  }
  getCompoIndiceFromForm(indiceId: number): CompoIndiceDto[] {
    return this.CompoIndice.value.map((compo) => {
      return new CompoIndiceDto({
        IndiceID: indiceId,
        IndiceLinkedID: compo.IndiceID==""?null:compo.IndiceID,
        EquityLinkedID: compo.ActionID==""?null:compo.ActionID,
        Poids: compo.Poids==""?null:compo.Poids,
        NombreTitre: compo.NombreTitres==""?null:compo.NombreTitres,
        Cours: compo.Cours==""?null:compo.Cours,
        FacteurFlottant: compo.FacteurFlottant==""?null:compo.FacteurFlottant,
        IntegrationDate: compo.DateIntegration==""?null:SHORTDATE(compo.DateIntegration),
        Status:compo.Statut==""?null:compo.Statut.ID
      });
    });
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
        Statut: [{ID:"",Label:""}, [Validators.required, ServerValidation]]

      })
    );
  }
  deleteCompo(i: number) {
    this.CompoIndice.removeAt(i);
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      if (
        [
          "ISIN",
          "ReutersCode",
          "TICKER",
          "DeviseID",
          "CodeMnemonique",
          "Name",
          "LongName",
          "ZoneGeographique",
          "TypeMarcheID",
          "SecteurID",
          "ValeurBase",
          "TypeIndiceID",
          "NatureIndiceID",
          "PlaceFinanciereID",
          "Gestionnaire",
          "FacteurPlafonnement",
          "FrequenceRevisionCompositionID",
          "SUPERVISEUR",
          "QuotationModeID",
          "IndiceSousJacent",
          "IndiceSousJacentID"
        ].includes(key)
      ) {
        this._generalGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      }
    });
    this._cdr.detectChanges();
  }

  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }

}
