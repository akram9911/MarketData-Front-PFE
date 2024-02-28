import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { ChangeDetectorRef, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from '@angular/material/legacy-dialog';
import { MatStepper } from '@angular/material/stepper';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { BasicTypeGetterService } from '../../../../basic/services/basic-type-getter.service';
import { FrequencyService, MarketTypeService, QuotationModesService, StockExchangeService } from '../../../../basic/services/basic.service';
import { IndiceSegmentationService, NatureIndiceService, SecteurIndiceService, TypeIndiceService } from '../../../../entities/services/entity.service';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { ServerValidation } from 'src/app/core/forms/validators/custom-validators';
import { IndiceService } from '../../../services/indice.service';
import { BasicModel } from '../../../../common/models/basic-model.model';
import { Indice } from '../../../models/indice.model';
import { takeUntil } from 'rxjs/operators';
import { BasicTypes } from '../../../../basic/services/basic-factory';
import { StatutMap, TypeCompoIndice, TypeCompoIndiceMap } from '../../../../common/enums/common-eums.enum';
import { Observable, forkJoin } from 'rxjs';
import { IndiceDto } from '../../../models/indice-dto.model';
import { CompoIndiceDto } from '../../../models/compo-indice-dto.model';
import { SHORTDATE } from 'src/app/core/common';
import { CompoIndiceService } from '../../../services/compo-indice.service';
import { CompoIndice } from '../../../models/compo-indice.model';
import { MatLegacySelectChange as MatSelectChange } from '@angular/material/legacy-select';
import * as errMessage from  'src/assets/messages/referential/IndiceErrMessage.json';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent extends TerminateComponent implements OnInit {
  _editForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  errors: any;

  // submit indice
  updatedFlag = false;
  editedIndice: Indice;


  // validations flags and props

  loading = false;


  secteursIndices: BasicModel[] = [];
  naturesIndices: BasicModel[] = [];
  typesIndices: BasicModel[] = [];
  devises: BasicModel[] = [];
  marketTypes: BasicModel[] = [];
  stockExchanges: BasicModel[] = [];
  quotationModes: BasicModel[] = [];
  frequency: BasicModel[] = [];
  indiceSegmentations: BasicModel[] = [];

  statutCompo = StatutMap;//enum

  selectedIsins = {
    Equities: [],
    Indices: []
  };
  isinIndiceCourant: string[] = [];

  // validations flags and props
  validationResponse: any;
  compoIndiceValidationchangedFlag = false;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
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
    private _compoIndiceService: CompoIndiceService,
    private _indiceSegmentationService: IndiceSegmentationService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef,
  ) {
    super();
  }

  ngOnInit(): void {
    this.fillLists();
    this.initForms();
    this.CompoIndice.valueChanges.subscribe(
      (res) => (this.compoIndiceValidationchangedFlag = true)
    );
  }
  initForms() {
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
      IndiceSousJacentISIN: ["", [ServerValidation]],
      IndiceSousJacentID: ["", [ServerValidation]],
      IndiceSegmentationID:["", [ServerValidation]]
    });

    this._editForm = this._fb.group({
      general: this._generalGroup,
      compo: this._fb.array([])//this._compoGroup,
    });
    this.patchForm();
  }
  patchForm() {
    this._indiceService
      .GetById(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((indice) => {
        this.editedIndice = indice;
        this._generalGroup.patchValue({
          ISIN: indice.Isin,
          ReutersCode: indice.ReutersCode,
          TICKER: indice.Ticker,
          DeviseID: indice.CurrencyID,
          CodeMnemonique: indice.CodeMnemonique,
          Name: indice.Name,
          LongName: indice.LongName,
          ZoneGeographique: indice.ZoneGeographique,
          TypeMarcheID: indice.MarketTypeID,
          SecteurID: indice.SecteurIndiceID,
          ValeurBase: indice.ValeurBase,
          TypeIndiceID: indice.TypeIndiceID,
          NatureIndiceID: indice.NatureIndiceID,
          PlaceFinanciereID: indice.StockExchangeID,
          Gestionnaire: indice.Gestionnaire,
          FacteurPlafonnement: indice.FacteurPlafonnement,
          FrequenceRevisionCompositionID: indice.FrequenceRevisionID,
          SUPERVISEUR: indice.Superviseur,
          QuotationModeID: indice.QuotationModeID,
          IndiceSousJacentISIN: indice.IndiceSousJacent?.Isin,
          IndiceSousJacentID: indice.IndiceSousJacentID,
          IndiceSegmentationID:indice.IndiceSegmentationID
        });
        this._compoIndiceService
          .GetByIndice(indice.ID)
          .pipe(takeUntil(this._destroyed$))
          .subscribe((res) => {
            res.forEach((x) => {
              x.EquityLinkedID ? this.addAction(x) : this.addIndice(x);
            });
          });
        this.selectedIsins.Indices.push(this.editedIndice.Isin);
        this.isinIndiceCourant.push(this.editedIndice.Isin);
      });

  }
  /* preselectedIsinSousJacent():string{
     //console.log(this._editForm.getRawValue().general.IndiceSousJacentISIN);
     return this._editForm.getRawValue().general.IndiceSousJacentISIN;
   }*/
  get CompoIndice(): UntypedFormArray {
    return this._editForm.controls.compo as UntypedFormArray;
  }
  addAction(v?: CompoIndice) {
    this.addCompoIndice(TypeCompoIndice.Action, v);
    if (v != null) {
      this.selectedIsins.Equities.push(this.getLincketISIN(v));
    }

  }
  addIndice(v?: CompoIndice) {
    this.addCompoIndice(TypeCompoIndice.Indice, v);
    if (v != null) {
      this.selectedIsins.Indices.push(this.getLincketISIN(v));
    }

  }
  get TypeCompoIndice() {
    return TypeCompoIndice.Indice
  }
  get TypeCompoAction() {
    return TypeCompoIndice.Action
  }
  private addCompoIndice(typeCompo: TypeCompoIndice, v?: CompoIndice) {
    this.CompoIndice.push(
      this._fb.group({
        ID: v ? v.ID : null,
        typeCompoID: [typeCompo, []],
        typeCompo: [TypeCompoIndiceMap.get(typeCompo), []],
        ActionID: [v ? v.EquityLinkedID : null, [ServerValidation]],
        IndiceID: [v ? v.IndiceLinkedID : null, [ServerValidation]],
        ISIN: [v ? this.getLincketISIN(v) : "", [Validators.required, ServerValidation]],
        Poids: [v ? v.Poids : "", [ServerValidation]],
        NombreTitres: [v ? v.NombreTitre : "", [ServerValidation]],
        Cours: [v ? v.Cours : "", [ServerValidation]],
        FacteurFlottant: [v ? v.FacteurFlottant : "", [ServerValidation]],
        DateIntegration: [v ? v.IntegrationDate : "", [Validators.required, ServerValidation]],
        Statut: [v ? v.Status : "", [Validators.required, ServerValidation]],
        StatutLIB: [v ? (v.Status ? StatutMap.get(v.Status) : "") : ""]
      })
    );

  }
  onChangeStatus(event:MatSelectChange){
    //console.log(event.value);
    //console.log(event.source.ngControl.control.parent);// this._generalGroup.patchValue
    (event.source.ngControl.control.parent as UntypedFormGroup).patchValue({StatutLIB:StatutMap.get(event.value)});
  }
  getLincketISIN(compo: CompoIndice): string {
    return compo.EquityLinked ? compo.EquityLinked.Isin : compo.IndiceLinked?.Isin;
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

      this._indiceSegmentationService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indiceSegmentations = res;
      });

  }

  selectIsin(isin: any, i: number): void {
    const oldIsin = this.CompoIndice.at(i).value.ISIN;
    console.log(oldIsin);
    switch (this.CompoIndice.at(i).value.typeCompoID) {
      case TypeCompoIndice.Action:
        this.CompoIndice.at(i).patchValue({
          ActionID: isin?.ID ? isin?.ID : null,
          IndiceID: null,
          ISIN: isin?.Isin ? isin?.Isin : null
        });
        if (isin?.ID) {
          this.selectedIsins.Equities.push(isin.Isin);
        }
        if (oldIsin && (!isin?.ID || oldIsin != isin?.Isin)) {
          const indexOldAction = this.selectedIsins.Equities.lastIndexOf(oldIsin);
          console.log(indexOldAction);
          if (indexOldAction > -1) {
            this.selectedIsins.Equities.splice(indexOldAction, 1);
          }
        }
        break;
      case TypeCompoIndice.Indice:
        this.CompoIndice.at(i).patchValue({
          ActionID: null,
          IndiceID: isin?.ID ? isin?.ID : null,
          ISIN: isin?.Isin ? isin?.Isin : null
        });
        if (isin?.ID) {
          this.selectedIsins.Indices.push(isin.Isin);
        }
        if (oldIsin && (!isin?.ID || oldIsin != isin?.Isin)) {
          const indexOldIndice = this.selectedIsins.Indices.lastIndexOf(oldIsin);
          if (indexOldIndice > -1) {
            this.selectedIsins.Indices.splice(indexOldIndice, 1);
          }
        }

        break;
    }

  }
  selectIsinIndice(isin: any) {
    this._generalGroup.patchValue({
      IndiceSousJacentISIN: isin.Isin?isin.Isin:null,
      IndiceSousJacentID: isin.ID?isin.ID:null
    });

  }
  validateForm():boolean{
    if (this._editForm.status == "INVALID") {
      var mapErreur: Map<string, string> = new Map<string, string>();
      if (this._editForm.controls.general.status == "INVALID") {
        var formGenenal: UntypedFormGroup = this._editForm.controls.general as UntypedFormGroup;
        var controls = formGenenal.controls;
        if ((controls.ISIN.errors != null && controls.ISIN.errors.required) || (controls.DeviseID.errors != null && controls.DeviseID.errors.required)
          || (controls.Name.errors != null && controls.Name.errors.required) || (controls.TypeIndiceID.errors != null && controls.TypeIndiceID.errors.required)
          || (controls.NatureIndiceID.errors != null && controls.NatureIndiceID.errors.required)
          || (controls.PlaceFinanciereID.errors != null && controls.PlaceFinanciereID.errors.required)
          || (controls.FacteurPlafonnement.errors != null && controls.FacteurPlafonnement.errors.required)) {
          mapErreur.set("formGeneralRequired", "General: Veuillez saisir les données obligatoires");
        } else {
          mapErreur.set("formGeneralInvalide", "General:Saisies invalides");
        }
      }
    if (this._editForm.controls.compo.status == "INVALID") {
      var formCompo: UntypedFormGroup = this._editForm.controls.compo as UntypedFormGroup;
      var controls = formCompo.controls;
      for (let i in controls) {
        var formCompoI: UntypedFormGroup = controls[i] as UntypedFormGroup;
        if (formCompoI.status == "INVALID") {
          var controlsI = formCompoI.controls;
          if ((controlsI.ISIN.errors != null && controlsI.ISIN.errors.required)
            || (controlsI.DateIntegration.errors != null && controlsI.DateIntegration.errors.required)
            || (controlsI.Statut.errors != null && controlsI.Statut.errors.required)) {
            mapErreur.set("formCompoRequired"+i, "composants (" + i + ") : Veuillez saisir les données obligatoires");
          } else {
            mapErreur.set("formCompoInvalide"+i, "composants (" + i + ") :Saisies invalides");
          }
        }
      }
    }
        
      if (mapErreur.size > 0) {
        let jsonObject = {};
        mapErreur.forEach((value, key) => {
          jsonObject[key] = value;
        });
        this.errors = jsonObject;
      } else {
        this.errors = { "form": "Saisies invalides" };
      }
      return false;
    }
    return true;
  }
  submit() {
    this.errors = null;
    if(!this.validateForm()){
      return;
    }
    this.updatedFlag = false;
    const indice:IndiceDto = this.getValueFromForm();
    indice.ListComposIndice=this.getCompoIndiceFromForm(this.data.ID);
    this._indiceService
      .Edit(this.editedIndice.ID, indice)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        indice.IsValid = true;
        if (this.selectedIsins.Indices.indexOf(indice.Isin) < 0) {
          this.selectedIsins.Indices.push(indice.Isin);
          this.isinIndiceCourant.push(indice.Isin);
        }
       /* const obs: Observable<any>[] = [];
        if (this.compoIndiceValidationchangedFlag) {
          this.CompoIndice.value.map((x) => {
            if (x.ID != null) {
              obs.push(
                this._compoIndiceService.Edit(
                  x.ID,
                  this.getLeCompoIndiceFromForm(this.data.ID, x)
                )
              );
            } else {
              obs.push(
                this._compoIndiceService.Add(
                  this.getLeCompoIndiceFromForm(this.data.ID, x)
                )
              );
            }
          });
          if (obs.length == 0) {
            this.loading = false;
            this.updatedFlag = true;
          }
          forkJoin(obs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
                this.updatedFlag = true;
                this.errors = null;
                this.loading = false;
              },
              (err) => {
                this.errors = err;
                this.loading = false;
              }
            );
        } else {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        }
        */
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
        (err) => {
          this.errors = err.message;
          this.transformErreursForDisplay()
          indice.IsValid = false;
          this.matchErrorsWithFormControls();
        }
      );

  }
  deleteCompo(i: number) {
    switch (this.CompoIndice.at(i).value.typeCompoID) {
      case TypeCompoIndice.Action:
        const index = this.selectedIsins.Equities.lastIndexOf(this.CompoIndice.at(i).value.ISIN);
        if (index > -1) {
          this.selectedIsins.Equities.splice(index, 1);
        }
        break;
      case TypeCompoIndice.Indice:
        if (this.isinIndiceCourant.indexOf(this.CompoIndice.at(i).value.ISIN) < 0) {
          const indexI = this.selectedIsins.Indices.lastIndexOf(this.CompoIndice.at(i).value.ISIN);
          if (indexI > -1) {
            this.selectedIsins.Indices.splice(indexI, 1);
          }
        }
        break;
    }
    /*if (this.CompoIndice.value[i].ID != null) {
      this._compoIndiceService
        .Delete(this.CompoIndice.value[i].ID)
        .pipe(takeUntil(this._destroyed$))
        .subscribe((res) => { });
    }*/
    this.CompoIndice.removeAt(i);
  }
 transformErreursForDisplay(){
  Object.keys(this.errors).map((key) => {
    for(let i in this.errors[key]){
      var keyErr=this.errors[key][i];
      if(keyErr.startsWith('{')){
        var tabErr :string[]=keyErr.split(':');
        var err:string=tabErr[0].substring(1);
        var param:string=tabErr[1].substring(0,tabErr[1].length-1);
        let valErr:string=errMessage[err];
        if(valErr){
          this.errors[key][i]=valErr.concat(param);
        }
      }else{
        let valErr=errMessage[keyErr];
        if(valErr){
          this.errors[key][i]=valErr;
        }
      }
    }
  });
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
          "IndiceSousJacentISIN",
          "IndiceSousJacentID",
          "IndiceSegmentationID"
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
    let err= Object.keys(obj).map((x) => obj[x]);
    return err;
  }

  onNoClick() {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }

  // Form Value Getters
  getValueFromForm(): IndiceDto {
    const addFormRawValue = this._editForm.getRawValue();
    return new IndiceDto({
      Isin: addFormRawValue.general.ISIN == "" ? null : addFormRawValue.general.ISIN,
      ReutersCode: addFormRawValue.general.ReutersCode == "" ? null : addFormRawValue.general.ReutersCode,
      Ticker: addFormRawValue.general.TICKER == "" ? null : addFormRawValue.general.TICKER,
      CodeMnemonique: addFormRawValue.general.CodeMnemonique == "" ? null : addFormRawValue.general.CodeMnemonique,
      Name: addFormRawValue.general.Name == "" ? null : addFormRawValue.general.Name,
      LongName: addFormRawValue.general.LongName == "" ? null : addFormRawValue.general.LongName,
      ZoneGeographique: addFormRawValue.general.ZoneGeographique == "" ? null : addFormRawValue.general.ZoneGeographique,
      Gestionnaire: addFormRawValue.general.Gestionnaire == "" ? null : addFormRawValue.general.Gestionnaire,
      Superviseur: addFormRawValue.general.SUPERVISEUR == "" ? null : addFormRawValue.general.SUPERVISEUR,
      ValeurBase: addFormRawValue.general.ValeurBase == "" ? null : addFormRawValue.general.ValeurBase,
      FacteurPlafonnement: addFormRawValue.general.FacteurPlafonnement == "" ? null : addFormRawValue.general.FacteurPlafonnement,
      CurrencyID: addFormRawValue.general.DeviseID == "" ? null : addFormRawValue.general.DeviseID,
      QuotationModeID: addFormRawValue.general.QuotationModeID == "" ? null : addFormRawValue.general.QuotationModeID,
      MarketTypeID: addFormRawValue.general.TypeMarcheID == "" ? null : addFormRawValue.general.TypeMarcheID,
      StockExchangeID: addFormRawValue.general.PlaceFinanciereID == "" ? null : addFormRawValue.general.PlaceFinanciereID,
      FrequenceRevisionID: addFormRawValue.general.FrequenceRevisionCompositionID == "" ? null : addFormRawValue.general.FrequenceRevisionCompositionID,
      TypeIndiceID: addFormRawValue.general.TypeIndiceID == "" ? null : addFormRawValue.general.TypeIndiceID,
      NatureIndiceID: addFormRawValue.general.NatureIndiceID == "" ? null : addFormRawValue.general.NatureIndiceID,
      SecteurIndiceID: addFormRawValue.general.SecteurID == "" ? null : addFormRawValue.general.SecteurID,
      IndiceSousJacentID: addFormRawValue.general.IndiceSousJacentID == "" ? null : addFormRawValue.general.IndiceSousJacentID,
      IndiceSegmentationID: addFormRawValue.general.IndiceSegmentationID == "" ? null : addFormRawValue.general.IndiceSegmentationID
    });
  }
  getCompoIndiceFromForm(indiceId: number): CompoIndiceDto[] {
    return this.CompoIndice.value.map((compo) => {
      return this.getLeCompoIndiceFromForm(indiceId, compo);
    });
  }
  getLeCompoIndiceFromForm(indiceId: number, compo: any): CompoIndiceDto {
    return new CompoIndiceDto({
      IndiceID: indiceId,
      IndiceLinkedID: compo.IndiceID == "" ? null : compo.IndiceID,
      EquityLinkedID: compo.ActionID == "" ? null : compo.ActionID,
      Poids: compo.Poids == "" ? null : compo.Poids,
      NombreTitre: compo.NombreTitres == "" ? null : compo.NombreTitres,
      Cours: compo.Cours == "" ? null : compo.Cours,
      FacteurFlottant: compo.FacteurFlottant == "" ? null : compo.FacteurFlottant,
      IntegrationDate: compo.DateIntegration == "" ? null : SHORTDATE(compo.DateIntegration),
      Status: compo.Statut == "" ? null : compo.Statut,
      ID:compo.ID==""?null:compo.ID
    });
  }


}
