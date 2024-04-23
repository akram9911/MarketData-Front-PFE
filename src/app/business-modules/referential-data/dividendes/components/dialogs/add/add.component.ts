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

type FormType = {
  Isin: FormControl<string | null>;
  Description: FormControl<string | null>;
  Quotation: FormControl<boolean | null>;
  InitialFaceValue: FormControl<number | null>;
  AssetClassID: FormControl<number | null>;
  CurrencyID: FormControl<number | null>;
  IssuerID: FormControl<number | null>;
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
  DebutExcercice: FormControl<Date | null>;
  FinExcercice: FormControl<Date | null>;
  CategorieFiscaleID: FormControl<number | null>;
  ModeReglementID: FormControl<number | null>;
  FormID: FormControl<number | null>;
  //RiskSectorID: FormControl<number | null>;
};

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent extends TerminateComponent implements OnInit{
  assetClasses: BasicModel[] = [];
  currencies: BasicModel[] = [];
  issuers: BasicModel[] = [];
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

  _generalGroup:FormGroup<FormType>;
  _addForm:FormGroup<{
    general:FormGroup<FormType>;
  }>;
  errors: any

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: DividendeService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService : BondService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }
  ngOnInit() {
    this.initForms();
    this.fillLists();
  }
  private fillLists() {
  }
  private initForms() {
    this._generalGroup = this._fb.group({
      Isin:  new FormControl<string|null>(null,Validators.required),
      Description:  new FormControl<string|null>(null,Validators.required),
      Quotation: new  FormControl<boolean|null>(null),
      InitialFaceValue: new  FormControl<number|null>(null,Validators.required),
      AssetClassID: new  FormControl<number|null>(null,Validators.required),
      CurrencyID: new  FormControl<number|null>(null,Validators.required),
      IssuerID: new FormControl<number|null>(null,Validators.required),
      StockExchangeID: new  FormControl<number|null>(null),
      CentralizingAgentID: new  FormControl<number|null>(null,Validators.required),
      IsDematerialized: new  FormControl<boolean|null>(null),
      QuotationNatureID: new  FormControl<number|null>(null),
      QuantityTypeID: new  FormControl<number|null>(null),
      ValidationStatusID: new  FormControl<number|null>(null),
      IssueAmount: new  FormControl<number|null>(null,Validators.required),
      NombreTitreEmis: new FormControl<number|null>(null,Validators.required),
      DepositaireCentralID: new  FormControl<number|null>(null,Validators.required),
      //BondID: new FormControl<number|null>(null,Validators.required),
      DebutExcercice: new FormControl<Date|null>(null,Validators.required),
      FinExcercice: new  FormControl<Date|null>(null),
      CategorieFiscaleID: new  FormControl<number|null>(null,Validators.required),
      ModeReglementID: new  FormControl<number|null>(null),
      FormID: new  FormControl<number|null>(null,Validators.required),
      //RiskSectorID: new  FormControl<number|null>(null,Validators.required),
    });

    this._addForm = this._fb.group({
      general: this._generalGroup
    });


  }

  protected submit(){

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
