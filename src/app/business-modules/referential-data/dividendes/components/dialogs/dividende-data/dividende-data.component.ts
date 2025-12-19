import { ChangeDetectorRef, Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DividendeService } from '../../../services/dividende.service';
import { CentralizingAgentService, IssuerService } from 'src/app/business-modules/referential-data/entities/services/entity.service';
import { BasicTypeGetterService } from 'src/app/business-modules/referential-data/basic/services/basic-type-getter.service';
import { AssetClassDividendeEnum, TypeTitreEnum, VALIDATION_STATUS } from 'src/app/business-modules/referential-data/common/enums/common-eums.enum';
import { KeyValCtrlsType, KeyValType } from 'src/app/business-modules/referential-data/common/enums/users-types';
import { Observable, forkJoin } from 'rxjs';
import { map, startWith, takeUntil } from 'rxjs/operators';
import { SORTSTRING } from 'src/app/core/common/helpers/helpers';
import { OpcvmService } from 'src/app/business-modules/referential-data/opcvm/services/opcvm.service';
import { EquityService } from 'src/app/business-modules/referential-data/actions/services/equity.service';
import { BasicTypes } from 'src/app/business-modules/referential-data/basic/services/basic-factory';
import { DividendeDto, DividendeDtoDefaultValues } from '../../../models/search/dividende-dto.model';
import { Dividende } from '../../../models/dividende.model';
import { BondSubClassService } from 'src/app/business-modules/referential-data/basic/services/basic.service';
import { AssetClass, BondSubClass, CategorieFiscale, CentralizingAgent, Currency, DepositaireCentral, Form, Issuer, ModeReglement, QuantityType, QuotationNature, StockExchange, ValidationStatus } from 'src/app/business-modules/referential-data/common/models/common-models.model';
import { BondService } from 'src/app/business-modules/referential-data/bonds/services/bond.service';
import { DefaultValuesService } from 'src/app/business-modules/referential-data/configuration/default-values/services/default-values.service';
import { Tables, TablesMap } from 'src/app/business-modules/referential-data/common/enums/tables.enum';
import { BasicModel } from 'projects/Deals/src/app/common/basic.model';
import * as moment from 'moment';
import { DividendeTermsheetService } from '../../../services/dividende-termsheet.service';
import { DividendeTermSheet } from '../../../models/dividende-term-sheet.model';
import * as saveAs from 'file-saver';
 
type TitreRelieType = {
  ID: number;
  Name: string;
  Type: TypeTitreEnum
};
 
type TitreRelieCtrlsType = {
  ID: FormControl<number | null>;
  Name: FormControl<string | null>;
  Type: FormControl<TypeTitreEnum | null>;
}
 
type FormGeneralType = {
  Isin: FormControl<string | null>;
  Description: FormControl<string | null>;
  Quotation: FormControl<boolean | null>;
  InitialFaceValue: FormControl<number | null>;
  AssetClass: FormGroup<KeyValCtrlsType>;
  AssetSubClassID: FormControl<number | null>;
  CurrencyID: FormControl<number | null>;
  StockExchangeID: FormControl<number | null>;
  CentralizingAgentID: FormControl<number | null>;
  IsDematerialized: FormControl<boolean | null>;
  QuotationNatureID: FormControl<number | null>;
  QuantityTypeID: FormControl<number | null>;
  ValidationStatusID: FormControl<VALIDATION_STATUS | null>;
  IssueAmount: FormControl<number | null>;
  NombreTitreEmis: FormControl<number | null>;
  DepositaireCentralID: FormControl<number | null>;
  DebutExercice: FormControl<Date | null>;
  FinExercice: FormControl<Date | null>;
  CategorieFiscaleID: FormControl<number | null>;
  ModeReglementID: FormControl<number | null>;
  FormID: FormControl<number | null>;
  TitreRelie: FormGroup<TitreRelieCtrlsType>;
  Issuer: FormGroup<KeyValCtrlsType>;
 
};
 
@Component({
  selector: 'dividende-data',
  templateUrl: './dividende-data.component.html',
  styleUrls: ['./dividende-data.component.scss']
})
export class DividendeDataComponent extends TerminateComponent implements OnInit{
  @Input ({required:true}) prefixTitle:string;
  @Input({required:true}) dividendeData:Observable<Dividende>;
  @Output() onNoClickEvent: EventEmitter<void> = new EventEmitter();
  @Output() onSubmitEvent: EventEmitter<DividendeDto> = new EventEmitter();
  typesTitres: KeyValType[] = [{ ID: TypeTitreEnum.Action, Name: "Action" }, { ID: TypeTitreEnum.Opcvm, Name: "Opcvm" }];
  assetClasses: AssetClass[] = [];
  allAssetSubClasses: BondSubClass[] = [];
  assetSubClasses: BondSubClass[] = [];
  currencies: Currency[] = [];
  issuers: Issuer[] = [];
  stockExchanges: StockExchange[] = [];
  centralizingAgents: CentralizingAgent[] = [];
  quotationNatures: QuotationNature[] = [];
  quantityTypes: QuantityType[] = [];
  depositairesCentral: DepositaireCentral[] = [];
  categorieFiscales: CategorieFiscale[] = [];
  modeReglements: ModeReglement[] = [];
  forms: Form[] = [];
  validationStatuss: ValidationStatus[] = [];
  filteredIssuers: Observable<Issuer[]>;
  filteredTitres: KeyValType[];
  termSheets: DividendeTermSheet[] = [];
 
  isNewRecord: boolean = false;

  _ctrlsIssuer: FormGroup<KeyValCtrlsType>;
  _ctrlAssetClass:FormGroup<KeyValCtrlsType>;
  _ctrlsTitreRelie: FormGroup<TitreRelieCtrlsType>;
  _generalGroup: FormGroup<FormGeneralType>;
  _editForm: FormGroup<{
    general: FormGroup<FormGeneralType>;
  }>;
  errors: any
  listAssetClass: string[] = [AssetClassDividendeEnum.DIVIDENDE, AssetClassDividendeEnum.COUPON, AssetClassDividendeEnum.DROIT];
  mapAssetClass:Map<number,string>=new Map<number,string>();

  // submit Dividende
  createdFlag = false;
  createdDividende: Dividende;

  constructor(
    private _dividendeService: DividendeService,
    private _termsheetService: DividendeTermsheetService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _assetSubClassService: BondSubClassService,
    private _defaultvalueService: DefaultValuesService,
    private _bondService: BondService,
    private _equityService: EquityService,
    private _opcvmService: OpcvmService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }
  ngOnInit() {
    this.initForms();
    this.fillLists();
    this.patchForm();
  }
  private initForms() {
    this._ctrlsTitreRelie = this._fb.group({
      ID: new FormControl<number | null>(null),
      Name: new FormControl<string | null>(null, Validators.required),
      Type: new FormControl<TypeTitreEnum | null>(null)
    });
    this._ctrlsIssuer = this._fb.group({
      ID: new FormControl<number | null>(null),
      Name: new FormControl<string | null>(null, Validators.required)
    });
    this._ctrlAssetClass = this._fb.group({
      ID: new FormControl<number | null>(null, Validators.required),
      Name: new FormControl<string | null>(null)
    });
    this._generalGroup = this._fb.group({
      Isin: new FormControl<string | null>(null, Validators.required),
      Description: new FormControl<string | null>(null, Validators.required),
      Quotation: new FormControl<boolean | null>(null),
      InitialFaceValue: new FormControl<number | null>(null, Validators.required),
      AssetClass: this._ctrlAssetClass,
      AssetSubClassID: new FormControl<number | null>(null, Validators.required),
      CurrencyID: new FormControl<number | null>(null, Validators.required),
      StockExchangeID: new FormControl<number | null>(null),
      CentralizingAgentID: new FormControl<number | null>(null, Validators.required),
      IsDematerialized: new FormControl<boolean | null>(null),
      QuotationNatureID: new FormControl<number | null>(null),
      QuantityTypeID: new FormControl<number | null>(null),
      ValidationStatusID: new FormControl<number | null>(VALIDATION_STATUS.NEW),
      IssueAmount: new FormControl<number | null>(null, Validators.required),
      NombreTitreEmis: new FormControl<number | null>(null, Validators.required),
      DepositaireCentralID: new FormControl<number | null>(null, Validators.required),
      DebutExercice: new FormControl<Date | null>(null, Validators.required),
      FinExercice: new FormControl<Date | null>(null),
      CategorieFiscaleID: new FormControl<number | null>(null, Validators.required),
      ModeReglementID: new FormControl<number | null>(null),
      FormID: new FormControl<number | null>(null, Validators.required),
      TitreRelie: this._ctrlsTitreRelie,
      Issuer: this._ctrlsIssuer
    });
 
    this._editForm = this._fb.group({
      general: this._generalGroup
    });
 
 
  }
  private fillLists() {
    this._defaultvalueService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          res
            .filter((x) => x.Tables == TablesMap.get(Tables.Dividendes))
            .map((x) => {
              DividendeDtoDefaultValues.set(x.Navfields + "ID", x.DefaultValue);
            });
          this.loadValues();
        },
        (err) => {
          this.loadValues();
        }
      );
  }
 
  loadValues() {
    const listDataSansErreurs: Observable<BasicModel[]|CentralizingAgent[]|Issuer[]|BondSubClass[]>[] = [
      this._basicTypeGetterService.getAll(BasicTypes.Currencies),
      this._basicTypeGetterService.getAll(BasicTypes.StockExchange),
      this._basicTypeGetterService.getAll(BasicTypes.QuotationNature),
      this._basicTypeGetterService.getAll(BasicTypes.QuantityType),
      this._basicTypeGetterService.getAll(BasicTypes.DepositaireCentral),
      this._basicTypeGetterService.getAll(BasicTypes.CategorieFiscale),
      this._basicTypeGetterService.getAll(BasicTypes.ModeReglement),
      this._basicTypeGetterService.getAll(BasicTypes.Forms),
      this._basicTypeGetterService.getAll(BasicTypes.ValidationStatus),
      this._basicTypeGetterService.getAll(BasicTypes.AssetClasses),
      this._assetSubClassService.getAll(),
      this._centralagentService.GetAll(),
      this._issuerService.GetAll(),
    ];
 
    forkJoin(listDataSansErreurs).pipe(takeUntil(this._destroyed$)).subscribe(
      (resTab)=>{
        this.fillListsSansErreurs(resTab);
        this.patchForm();
      });
  }
 
  private fillListsSansErreurs(resTab: (BasicModel[]|CentralizingAgent[]|Issuer[]|BondSubClass[])[]) {
    this.currencies = resTab[0] as Currency[];
    this.stockExchanges = resTab[1] as StockExchange[];
    this.quotationNatures = resTab[2] as QuotationNature[];
    this.quantityTypes = resTab[3] as QuantityType[];
    this.depositairesCentral = resTab[4] as DepositaireCentral[];
    this.categorieFiscales = resTab[5] as CategorieFiscale[];
    this.modeReglements = resTab[6] as ModeReglement[];
    this.forms = resTab[7] as Form[];
    this.validationStatuss = resTab[8] as ValidationStatus[];
 
    const allAssetClasses = resTab[9] as AssetClass[];
    const filteredAssetClasses = allAssetClasses.filter((e: any) =>
      this.listAssetClass.includes(e.ShortName)
    );
    filteredAssetClasses.forEach((e: any) =>
      this.mapAssetClass.set(e.ID, e.ShortName)
    );
    this.assetClasses = filteredAssetClasses;
 
    const allSubClasses = resTab[10] as BondSubClass[];
    this.allAssetSubClasses = allSubClasses.filter((e) =>
      this.listAssetClass.includes(e.Category)
    );
    this._ctrlAssetClass.controls.ID.valueChanges.subscribe((v) => {
      this._ctrlsTitreRelie.patchValue({ ID: null, Name: null });
      this._filterAssetClass(v);
    });
 
    this.centralizingAgents = resTab[11] as CentralizingAgent[];
 
    const issuers = resTab[12] as Issuer[];
    this.issuers = issuers.sort(SORTSTRING);
    this.filteredIssuers = this._ctrlsIssuer.controls.Name.valueChanges.pipe(
      startWith(""),
      map((value) => this._filterIssuers(value)));
 
    this._ctrlsTitreRelie.controls.Name.valueChanges.subscribe((v) => {
      this._filterTitreRelie(v);
    });
  }
 
  patchForm() {
    this.dividendeData
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          let dividende: Dividende = res;
          this.isNewRecord = dividende.ID == undefined || dividende.ID == null;

          this._ctrlsIssuer.patchValue({
            ID: dividende.Issuer?.ID,
            Name: dividende.Issuer?.Description
          });
          this._ctrlAssetClass.patchValue({
            ID: dividende.AssetClass?.ID,
            Name: dividende.AssetClass?.Description
          });
          this._filterAssetClass(dividende.AssetClass?.ID);
          let typeTitre: number;
          let idTitre: number;
          let titre: string;
          if (dividende.EquityID != null) {
            typeTitre = TypeTitreEnum.Action;
            idTitre = dividende.EquityID;
            titre = dividende.Equity?.Isin;
          } else if (dividende.OpcvmID != null) {
            typeTitre = TypeTitreEnum.Opcvm;
            idTitre = dividende.OpcvmID;
            titre = dividende.Opcvm?.Isin;
          } else if (dividende.BondID != null) {
            typeTitre = TypeTitreEnum.Bond;
            idTitre = dividende.BondID;
            titre = dividende.Bond?.Isin;
          }
          this._ctrlsTitreRelie.patchValue({
            ID: idTitre,
            Type: typeTitre,
            Name: titre
          });
 
          const today = new Date();
          const generalValues: any = {
            Isin: dividende.Isin,
            Quotation: dividende.Quotation,
            InitialFaceValue: dividende.InitialFaceValue,
            AssetSubClassID: dividende.AssetSubClassID,
            CurrencyID: dividende.CurrencyID,
            StockExchangeID: dividende.StockExchangeID,
            CentralizingAgentID: dividende.CentralizingAgentID,
            IsDematerialized: dividende.IsDematerialized,
            QuotationNatureID: dividende.QuotationNatureID,
            QuantityTypeID: dividende.QuantityTypeID,
            ValidationStatusID: dividende.ValidationStatusID,
            IssueAmount: dividende.IssueAmount,
            NombreTitreEmis: dividende.NombreTitreEmis,
            DepositaireCentralID: dividende.DepositaireCentralID,
            DebutExercice: dividende.DebutExercice ? new Date(dividende.DebutExercice) : null,
            FinExercice: dividende.FinExercice ? new Date(dividende.FinExercice)  : null,
            CategorieFiscaleID: dividende.CategorieFiscaleID,
            ModeReglementID: dividende.ModeReglementID,
            Description: dividende.Description,
            FormID: dividende.FormID,
          };
 
          if (this.isNewRecord) {
            this.applyDefaultValues(generalValues);
          }
 
          this._generalGroup.patchValue(generalValues);

          if (!this.isNewRecord) {
            this._dividendeService
              .getTermsheets(dividende.ID)
              .pipe(takeUntil(this._destroyed$))
              .subscribe(
                (res) => {
                  this.termSheets = res;
                },
                (err) => {
                  this.termSheets = [];
                }
              );
          }
        }
      );
  }
 
  private applyDefaultValues(values: any): void {
    const today = new Date();
   
    values.InitialFaceValue = DividendeDtoDefaultValues.get("InitialFaceValue");
    values.CurrencyID = values.CurrencyID ?? this.currencies.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("CurrencyID")
          )?.ID;
    values.StockExchangeID = this.stockExchanges.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("StockExchangeID")
          )?.ID;
    values.QuotationNatureID = this.quotationNatures.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("QuotationNatureID")
          )?.ID;
    values.QuantityTypeID = this.quantityTypes.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("QuantityTypeID")
          )?.ID;
    values.DepositaireCentralID = this.depositairesCentral.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("DepositaireCentralID")
          )?.ID;
    values.CategorieFiscaleID = this.categorieFiscales.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("CategorieFiscaleID")
          )?.ID;
    values.ModeReglementID = this.modeReglements.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("ModeReglementID")
          )?.ID;
    values.FormID = this.forms.find(
            (x) => x.ShortName == DividendeDtoDefaultValues.get("FormID")
          )?.ID;
    values.DebutExercice = this.addBusinessDays(today, -15);
    values.FinExercice = this.addBusinessDays(today, 10);
    values.IssueAmount = DividendeDtoDefaultValues.get("IssueAmount");
    values.NombreTitreEmis = DividendeDtoDefaultValues.get("NombreTitreEmis");
  }

  private addBusinessDays(startDate: Date, days: number): Date {
    let currentDate = new Date(startDate);
    let addedDays = 0;
    const increment = days >= 0 ? 1 : -1;
 
    while (addedDays < Math.abs(days)) {
      currentDate.setDate(currentDate.getDate() + increment);
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        addedDays++;
      }
    }
 
    return currentDate;
  }
 
 
  private _filterAssetClass(v: number) {
    if (v) {
      this.assetSubClasses = this.allAssetSubClasses.filter(e => e.Category == this.mapAssetClass.get(v));
    } else {
      this.assetSubClasses = [];
    }
  }
  private _filterIssuers(value: string | Issuer): Issuer[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      let list = this.issuers.filter((x) =>
        x.Description.toLowerCase().includes(filterValue)
      );
      if (list.length === 0) {
        this._ctrlsIssuer.patchValue({ ID: null });
      }
      return list;
    }
  }
  private _filterTitreRelie(value: any) {
    this.filteredTitres = [];
    let idAssetClass=this._ctrlAssetClass.getRawValue().ID;
    if(!idAssetClass){
      return;
    }
    let type:AssetClassDividendeEnum= this.mapAssetClass.get(idAssetClass) as AssetClassDividendeEnum;
    if (typeof value == "string") {
      //dividende: le titre relié est de type action et opcvm
      //droit:le titre relié est de type bond ou action
      //coupons:le titre relié est de type Bonds/TCN
      let listEquities: Observable<TitreRelieType[]> =new Observable<TitreRelieType[]>();
      let listDataTitre: Observable<TitreRelieType[]>=new Observable<TitreRelieType[]>();
      switch(type){
        case AssetClassDividendeEnum.DROIT:
          listEquities = this._equityService.AutoCompleteISINWithIdsValide(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Action)));
          listDataTitre= this._bondService.AutoCompleteISINWithIdsValide(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Bond)));
          break;
        case AssetClassDividendeEnum.DIVIDENDE:
          listEquities = this._equityService.AutoCompleteISINWithIdsValide(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Action)));
          listDataTitre= this._opcvmService.AutoCompleteISINWithIdsValide(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Opcvm)));
          break;
        case AssetClassDividendeEnum.COUPON:
          listDataTitre= this._bondService.AutoCompleteISINWithIdsValide(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Bond)));
          break;
      }
      switch(type){
        case AssetClassDividendeEnum.DROIT:
        case AssetClassDividendeEnum.DIVIDENDE:
          forkJoin([listEquities, listDataTitre]).pipe(takeUntil(this._destroyed$)).subscribe(
            (resTab) => {
              this.filteredTitres = [];
              let list1 = resTab[0];
              let list2 = resTab[1];
              if (list1.length === 0 && list2.length === 0) {
                this._ctrlsTitreRelie.patchValue({ ID: null });
              } else {
                this.filteredTitres.push(...list1);
                this.filteredTitres.push(...list2);
              }
            }
          );
          break;
        case AssetClassDividendeEnum.COUPON:
          listDataTitre.pipe(takeUntil(this._destroyed$)).subscribe(res=>{
            if(res.length===0){
              this._ctrlsTitreRelie.patchValue({ ID: null });
            }else{
              this.filteredTitres=res;
            }
          });
          break;
      }
    }
 
  }
  private mapToTitres(val: any, type: TypeTitreEnum): TitreRelieType[] {
    let list: TitreRelieType[] = val.map(e => { return { ID: e.ID, Name: e.Isin, Type: type } as TitreRelieType; });
    return list;
  }
 
  resetTitreRelie() {
    this._ctrlsTitreRelie.patchValue({ ID: null, Name: null, Type: null });
  }
  resetIssuers() {
    this._ctrlsIssuer.patchValue({ ID: null, Name: null });
  }
  onSelectIssuer(value: Issuer) {
    this._ctrlsIssuer.patchValue({ ID: value.ID, Name: value.Description });
  }
  onSelectTitreRelie(value: TitreRelieType) {
    this._ctrlsTitreRelie.patchValue({ ID: value.ID, Name: value.Name, Type: value.Type });
  }

  mapTermSheetsWithDividendeId(id: number): DividendeTermSheet[] {
    return this.termSheets.map(ts => ({
      ...ts,
      DividendeID: id
    }));
  }

  // Upload prospectus
  onFileChange(event: any) {
    const files: FileList = event.target.files;

    if (files && files.length) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        const fileByteArray: number[] = [];

        reader.onload = () => {
          const arr = new Uint8Array(reader.result as ArrayBuffer);
          for (let i = 0; i < arr.length; i++) {
            fileByteArray.push(arr[i]);
          }

          const termSheet = new DividendeTermSheet(fileByteArray);
          termSheet.InformationDocName = file.name;

          const alreadyExists = this.termSheets.some(p => p.InformationDocName === file.name);
          if (!alreadyExists) {
            this.termSheets.push(termSheet);
          }
        };

        reader.readAsArrayBuffer(file);
      });
    }
  }

  removeTermSheet(index: number) {
    this.termSheets.splice(index, 1);
  }

  Download(file, filename) {
    const byteCharacters = atob(file);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray]);
    saveAs(blob, filename);
  }

  protected submit() {
    this.onSubmitEvent.emit(this.getDataFromForm());
  }

  private toDate(value: any): Date | null {
    if (!value) return null;
    if (value instanceof Date) return value;
    if (moment.isMoment(value)) return value.toDate();
    return null;
  }
  
  private getDataFromForm(): DividendeDto {
    const addFormRawValue = this._editForm.getRawValue();
    if (this.termSheets && this.termSheets.length) {
      const isin = addFormRawValue.general.Isin;
  
      this.termSheets.forEach((prospectus) => {
        prospectus.Isin = isin;
      });
    }
    let data: DividendeDto = new DividendeDto();
    let dataForm = this._editForm.getRawValue().general;
    data.Isin = dataForm.Isin;
    data.Quotation = dataForm.Quotation;
    data.InitialFaceValue = dataForm.InitialFaceValue;
    data.AssetClassID = dataForm.AssetClass.ID;
    data.AssetSubClassID=dataForm.AssetSubClassID;
    data.CurrencyID = dataForm.CurrencyID;
    data.IssuerID = dataForm.Issuer.ID;
    data.StockExchangeID = dataForm.StockExchangeID;
    data.CentralizingAgentID = dataForm.CentralizingAgentID;
    data.IsDematerialized = dataForm.IsDematerialized;
    data.QuotationNatureID = dataForm.QuotationNatureID;
    data.QuantityTypeID = dataForm.QuantityTypeID;
    data.ValidationStatusID = dataForm.ValidationStatusID;
    data.IssueAmount = dataForm.IssueAmount;
    data.NombreTitreEmis = dataForm.NombreTitreEmis;
    data.DepositaireCentralID = dataForm.DepositaireCentralID;
    data.DividendeTermSheets = this.termSheets;
    
    const debutDate = this.toDate(dataForm.DebutExercice);
    const finDate = this.toDate(dataForm.FinExercice);

    data.DebutExercice = debutDate
      ? new Date(Date.UTC(
        debutDate.getFullYear(),
        debutDate.getMonth(),
        debutDate.getDate(),
        12, 0, 0))
      : null;
    data.FinExercice = finDate
      ? new Date(Date.UTC(
        finDate.getFullYear(),
        finDate.getMonth(),
        finDate.getDate(),
        12, 0, 0))
      : null;
      
    data.CategorieFiscaleID = dataForm.CategorieFiscaleID;
    data.ModeReglementID = dataForm.ModeReglementID;
    data.Description = dataForm.Description;
    data.FormID = dataForm.FormID;
    switch(dataForm.TitreRelie.Type ){
      case TypeTitreEnum.Action:
        data.EquityID = dataForm.TitreRelie.ID;
        data.OpcvmID = null;
        data.BondID=null;
        break;
      case TypeTitreEnum.Opcvm:
        data.EquityID = null;
        data.OpcvmID = dataForm.TitreRelie.ID;
        data.BondID=null;
        break;
      case TypeTitreEnum.Bond:
        data.EquityID = null;
        data.OpcvmID =null ;
        data.BondID=dataForm.TitreRelie.ID;
        break;
    }
    return data;
  }
  protected onNoClick() {
    this.onNoClickEvent.emit();
  }
 
  protected flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
  protected getLabelFromArray(id: number, arr: any[]): any {
    return arr.find((x) => x.ID == id);
  }
  matchErrorsWithFormControls( err:any) {
    this.errors = err.message;
    Object.keys(this.errors).map((key) => {
      if (
        [
          'Isin','Description','Quotation','InitialFaceValue','AssetClassID','CurrencyID',
          'StockExchangeID','CentralizingAgentID','IsDematerialized','QuotationNatureID','QuantityTypeID',
          'ValidationStatusID','IssueAmount','NombreTitreEmis','DepositaireCentralID','DebutExercice',
          'FinExercice','CategorieFiscaleID','ModeReglementID','FormID'
        ].includes(key)
      ) {
        this._generalGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "IssuerID",
        ].includes(key)
      ) {
        this._ctrlsIssuer.controls["Name"].setErrors({
          ServerValidation: true,
        });
      }
      else if (
        [
          "TitreID",
        ].includes(key)
      ) {
        this._ctrlsTitreRelie.controls["Name"].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "AssetClassID",
        ].includes(key)
      ) {
        this._ctrlAssetClass.controls["ID"].setErrors({
          ServerValidation: true,
        });
      }
    });
    this._cdr.detectChanges();
  }
}