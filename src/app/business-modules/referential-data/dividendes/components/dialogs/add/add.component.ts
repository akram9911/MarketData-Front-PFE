import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { Form, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BasicModel } from 'projects/Deals/src/app/common/basic.model';
import { AssetClass, CentralizingAgent, Currency, Issuer, QuantityType, QuotationNature, RiskSecteur, StockExchange, ValidationStatus } from 'src/app/business-modules/referential-data/common/models/common-models.model';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { DividendeService } from '../../../services/dividende.service';
import { CentralizingAgentService, IssuerService } from 'src/app/business-modules/referential-data/entities/services/entity.service';
import { BasicTypeGetterService } from 'src/app/business-modules/referential-data/basic/services/basic-type-getter.service';
import { BondService } from 'src/app/business-modules/referential-data/bonds/services/bond.service';
import { TypeTitreEnum } from 'src/app/business-modules/referential-data/common/enums/common-eums.enum';
import { KeyValCtrlsType, KeyValType } from 'src/app/business-modules/referential-data/common/enums/users-types';
import { MatRadioChange } from '@angular/material/radio';
import { Observable, concat, forkJoin } from 'rxjs';
import { concatMap, map, startWith, takeUntil } from 'rxjs/operators';
import { SORTSTRING } from 'src/app/core/common/helpers/helpers';
import { OpcvmService } from 'src/app/business-modules/referential-data/opcvm/services/opcvm.service';
import { EquityService } from 'src/app/business-modules/referential-data/actions/services/equity.service';

type TitreRelieType = {
  ID: number;
  Name: string;
  Type:TypeTitreEnum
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
  AssetClassID: FormControl<number | null>;
  CurrencyID: FormControl<number | null>;
  //IssuerID: FormControl<number | null>;
  StockExchangeID: FormControl<number | null>;
  CentralizingAgentID: FormControl<number | null>;
  IsDematerialized: FormControl<boolean | null>;
  QuotationNatureID: FormControl<number | null>;
  QuantityTypeID: FormControl<number | null>;
  ValidationStatusID: FormControl<number | null>;
  IssueAmount: FormControl<number | null>;
  NombreTitreEmis: FormControl<number | null>;
  DepositaireCentralID: FormControl<number | null>;
  //BondID: FormControl<number | null>;
  DebutExercice: FormControl<Date | null>;
  FinExercice: FormControl<Date | null>;
  CategorieFiscaleID: FormControl<number | null>;
  ModeReglementID: FormControl<number | null>;
  FormID: FormControl<number | null>;
  //RiskSectorID: FormControl<number | null>;
  TitreRelie: FormGroup<TitreRelieCtrlsType>;
  //TypeTitreRelie: FormControl<number | null>;
  Issuer: FormGroup<KeyValCtrlsType>;

};



@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent extends TerminateComponent implements OnInit {
  typesTitres: KeyValType[] = [{ ID: TypeTitreEnum.Action, Name: "Action" }, { ID: TypeTitreEnum.Opcvm, Name: "Opcvm" }];
  assetClasses: BasicModel[] = [];
  currencies: BasicModel[] = [];
  issuers: KeyValType[] = [];
  stockExchanges: BasicModel[] = [];
  centralizingAgents: BasicModel[] = [];
  quotationNatures: BasicModel[] = [];
  quantityTypes: BasicModel[] = [];
  validationStatuss: BasicModel[] = [];
  depositairesCentral: BasicModel[] = [];
  categorieFiscales: BasicModel[] = [];
  modeReglements: BasicModel[] = [];
  forms: Form[] = [];
  riskSectors: RiskSecteur[] = [];

  //searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<KeyValType[]>;
  filteredTitres: KeyValType[];

  _ctrlsIssuer: FormGroup<KeyValCtrlsType>;
  _ctrlsTitreRelie: FormGroup<TitreRelieCtrlsType>;
  _generalGroup: FormGroup<FormGeneralType>;
  _addForm: FormGroup<{
    general: FormGroup<FormGeneralType>;
  }>;
  errors: any

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dividendeService: DividendeService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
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
    this._generalGroup = this._fb.group({
      Isin: new FormControl<string | null>(null, Validators.required),
      Description: new FormControl<string | null>(null, Validators.required),
      Quotation: new FormControl<boolean | null>(null),
      InitialFaceValue: new FormControl<number | null>(null, Validators.required),
      AssetClassID: new FormControl<number | null>(null, Validators.required),
      CurrencyID: new FormControl<number | null>(null, Validators.required),
      //IssuerID: new FormControl<number|null>(null,Validators.required),
      StockExchangeID: new FormControl<number | null>(null),
      CentralizingAgentID: new FormControl<number | null>(null, Validators.required),
      IsDematerialized: new FormControl<boolean | null>(null),
      QuotationNatureID: new FormControl<number | null>(null),
      QuantityTypeID: new FormControl<number | null>(null),
      ValidationStatusID: new FormControl<number | null>(null),
      IssueAmount: new FormControl<number | null>(null, Validators.required),
      NombreTitreEmis: new FormControl<number | null>(null, Validators.required),
      DepositaireCentralID: new FormControl<number | null>(null, Validators.required),
      //BondID: new FormControl<number|null>(null,Validators.required),
      DebutExercice: new FormControl<Date | null>(null, Validators.required),
      FinExercice: new FormControl<Date | null>(null),
      CategorieFiscaleID: new FormControl<number | null>(null, Validators.required),
      ModeReglementID: new FormControl<number | null>(null),
      FormID: new FormControl<number | null>(null, Validators.required),
      //RiskSectorID: new  FormControl<number|null>(null,Validators.required),
      TitreRelie: this._ctrlsTitreRelie,
      //TypeTitreRelie: new FormControl<number>(TypeTitre.Action),
      Issuer: this._ctrlsIssuer
    });

    this._addForm = this._fb.group({
      general: this._generalGroup
    });


  }
  private fillLists() {
    this._issuerService.GetAll().pipe(takeUntil(this._destroyed$)).subscribe(res => {
      this.issuers = res.sort(SORTSTRING).map(e => { return { ID: e.ID, Name: e.Description } as KeyValType; });
      this.filteredIssuers = this._ctrlsIssuer.controls.Name.valueChanges.pipe(
        startWith(""),
        map((value) => this._filterIssuers(value)));
    });
    this._ctrlsTitreRelie.controls.Name.valueChanges.subscribe((v) => {
      this._filterTitreRelie(v);
    });

  }

  private _filterIssuers(value: string | KeyValType): KeyValType[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      let list = this.issuers.filter((x) =>
        x.Name.toLowerCase().includes(filterValue)
      );
      if (list.length === 0) {
        this._ctrlsIssuer.patchValue({ ID: null });
      }
      return list;
    }
  }
  private _filterTitreRelie(value: any) {
    this.filteredTitres = [];
    if (typeof value == "string") {
      let listEquities: Observable<TitreRelieType[]> = this._equityService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v,TypeTitreEnum.Action)));
      let listOpcvms: Observable<TitreRelieType[]> = this._opcvmService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v,TypeTitreEnum.Opcvm)));
      forkJoin([listEquities, listOpcvms]).pipe(takeUntil(this._destroyed$)).subscribe(
        (resTab) => {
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
     /*  this._bondService.AutoCompleteISINWithIds(value).subscribe((res: any) => {
        let list: KeyValType[] = res.map(e => { return { ID: e.ID, Name: e.Isin } as KeyValType; });
        if (list.length === 0) {
          this._ctrlsTitreRelie.patchValue({ ID: null });
        }
        this.filteredTitres = list;
      }); */
    }

  }
  private mapToTitres(val: any, type:TypeTitreEnum): TitreRelieType[] {
    let list: TitreRelieType[] = val.map(e => { return { ID: e.ID, Name: e.Isin,Type:type } as TitreRelieType; });
    return list;
  }

  resetTitreRelie() {
    this._ctrlsTitreRelie.patchValue({ ID: null, Name: null,Type:null });
  }
  resetIssuers() {
    this._ctrlsIssuer.patchValue({ ID: null, Name: null });
  }
  // display function for autocomplete label
  /* displayFn(e: Issuer): string | undefined {
    return e?.Description;
  } */
  onSelectIssuer(value:KeyValType ) {
    this._ctrlsIssuer.patchValue({ ID: value.ID, Name: value.Name });
  }
  onSelectTitreRelie(value: TitreRelieType) {
    this._ctrlsTitreRelie.patchValue({ ID: value.ID, Name: value.Name, Type:value.Type });
    console.log(value);
  }

  protected submit() {

  }
  protected onNoClick() {
    this.dialogRef.close();
  }

  protected flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
  protected getLabelFromArray(id: number, arr: BasicModel[]): BasicModel {
    return arr.find((x) => x.ID == id);
  }
}
