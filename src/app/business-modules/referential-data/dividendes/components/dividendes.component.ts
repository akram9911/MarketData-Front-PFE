import { Component } from '@angular/core';
import { DividendeService } from '../services/dividende.service';
import { DividendeAuditService } from '../services/audit/dividende-audit.service';
import * as Titles from "../../common/strings";
import { Title } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { ActivatedRoute } from '@angular/router';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { AddComponent } from './dialogs/add/add.component';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_CANCELED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_RESTORED_ELEMENT, NOTIFICATION_VALIDATED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { PageEvent } from '@angular/material/paginator';
import { map, takeUntil } from 'rxjs/operators';
import { Dividende } from '../models/dividende.model';
import { DividendeSearchCriteria } from '../models/search/dividende-search-criteria.model';
import { AssetClass, Currency, Issuer, StockExchange, ValidationStatus } from '../../common/models/common-models.model';
import { AssetClassesService, CurrenciesService, StockExchangeService, ValidationStatusService } from '../../basic/services/basic.service';
import { IssuerService } from '../../entities/services/entity.service';
import { SORTSTRING } from 'src/app/core/common';
import { EditComponent } from './dialogs/edit/edit.component';
import { DetailsComponent } from './dialogs/details/details.component';
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { ExportDialogComponent } from 'src/app/core/ui/components/export-dialog/export-dialog.component';
import { AssetClassDividendeEnum, TypeTitreEnum } from '../../common/enums/common-eums.enum';
import { CancelComponent } from './dialogs/cancel/cancel.component';
import { KeyValType } from '../../common/enums/users-types';
import { Observable, forkJoin } from 'rxjs';
import { BondService } from '../../bonds/services/bond.service';
import { EquityService } from '../../actions/services/equity.service';
import { OpcvmService } from '../../opcvm/services/opcvm.service';
type TitreRelieType = {
  ID: number;
  Name: string;
  Type: TypeTitreEnum
};
@Component({
  selector: 'app-dividendes',
  templateUrl: './dividendes.component.html',
  styleUrls: ['./dividendes.component.scss']
})
export class DividendesComponent extends PswCRUDComponent {
  searchCriteria: DividendeSearchCriteria;
  // Lists
  currencies: Currency[] = [];
  issuers: Issuer[] = [];
  assetClasses: AssetClass[] = [];
  validationStatus: ValidationStatus[] = [];
  listAssetClass: string[] = [AssetClassDividendeEnum.DIVIDENDE, AssetClassDividendeEnum.COUPON, AssetClassDividendeEnum.DROIT];
  mapAssetClass:Map<number,string>=new Map<number,string>();
  filteredTitres: KeyValType[];
  constructor(
    private _dividendeService: DividendeService,
    private _dividendeAuditService: DividendeAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _currencyService: CurrenciesService,
    private _issuerService: IssuerService,
    private _assetClassesService: AssetClassesService,
    private _bondService: BondService,
    private _equityService: EquityService,
    private _opcvmService: OpcvmService,
    private _validationStatusService: ValidationStatusService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.DividendesTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Description",
      "AssetClass.ShortName",
      "Currency.ShortName",
      "Issuer.ShortName",
      "ValidationStatus",
      "Operations",
    ];
    this.searchCriteria = new DividendeSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };
  }
  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
  }
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._dividendeService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._dividendeService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }
  fillSearchLists() {
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });
    this._issuerService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.issuers = res.sort(SORTSTRING);

      });

    this._assetClassesService.getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses = res.filter(e => this.listAssetClass.includes(e.ShortName)).sort(SORTSTRING);
        let filterAssetClass = res.filter(e => this.listAssetClass.includes(e.ShortName));
        filterAssetClass.forEach(e => this.mapAssetClass.set(e.ID, e.ShortName));
      });
    this._validationStatusService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.validationStatus = res));
  }
  
  onChangeTitre(value: any){
    //console.log("onChangeTitre");
    //console.log(value);
    this._filterTitreRelie(value);
  }
  onChangeAssetClass(value: any){
    //console.log("onChangeAssetClass");
    //console.log(value);
    //this._ctrlsTitreRelie.patchValue({ ID: null,Name:null });
    this.searchCriteria.TitreID=null;
    this.searchCriteria.TitreName=null;
  }
 
  onSelectTitreRelie(value: any) {
    //console.log(value);
    //this._ctrlsTitreRelie.patchValue({ ID: value.ID, Name: value.Name, Type: value.Type });
    this.searchCriteria.TitreID=value.ID;
    this.searchCriteria.TitreName=value.Name;
    this.searchCriteria.TitreType=value.Type;
  }
  resetTitreRelie() {
    //this._ctrlsTitreRelie.patchValue({ ID: null, Name: null, Type: null });
    this.searchCriteria.TitreID=null;
    this.searchCriteria.TitreName=null;
    this.searchCriteria.TitreType=null;
  }
  applySearchCriteria(event?: PageEvent) {
    super.applySearchCriteria(event);
    switch(this.searchCriteria.TitreType ){
      case TypeTitreEnum.Action:
        this.searchCriteria.DividendeDTO.EquityID = this.searchCriteria.TitreID;
        this.searchCriteria.DividendeDTO.OpcvmID = null;
        this.searchCriteria.DividendeDTO.BondID=null;
        break;
      case TypeTitreEnum.Opcvm:
        this.searchCriteria.DividendeDTO.EquityID = null;
        this.searchCriteria.DividendeDTO.OpcvmID = this.searchCriteria.TitreID;
        this.searchCriteria.DividendeDTO.BondID=null;
        break;
      case TypeTitreEnum.Bond:
        this.searchCriteria.DividendeDTO.EquityID = null;
        this.searchCriteria.DividendeDTO.OpcvmID =null ;
        this.searchCriteria.DividendeDTO.BondID=this.searchCriteria.TitreID;
        break;
    }
    this._dividendeService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._dividendeService);
        },
        (err) => {
          this.isEmptyResults = true;
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
    return event;
  }
  private _filterTitreRelie(value: any) {
    this.filteredTitres = [];
    let idAssetClass=this.searchCriteria.DividendeDTO.AssetClassID;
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
          listEquities = this._equityService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Action)));
          listDataTitre= this._bondService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Bond)));
          break;
        case AssetClassDividendeEnum.DIVIDENDE:
          listEquities = this._equityService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Action)));
          listDataTitre= this._opcvmService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Opcvm)));
          break;
        case AssetClassDividendeEnum.COUPON:
          listDataTitre= this._bondService.AutoCompleteISINWithIds(value).pipe(map((v) => this.mapToTitres(v, TypeTitreEnum.Bond)));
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
                //this._ctrlsTitreRelie.patchValue({ ID: null });
                this.searchCriteria.TitreID=null;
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
              //this._ctrlsTitreRelie.patchValue({ ID: null });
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
  selectIssuer(e) {
    if (e != null)
    {
      this.searchCriteria.DividendeDTO.IssuerID = e.ID;
    }
    else
    {
      this.searchCriteria.DividendeDTO.IssuerID = null;
    }
  }
  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Dividendes/Droits",
        project: "referential",
        FieldGroups: [
          {
            Label: "Dividende/Droit",
            GroupName: "FieldsNameList",
            SubGroups: [{ Label: "Dividende" }],
          },
        ],
      },
      width: "60%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = Object.assign({}, this.searchCriteria, ...result);
        this._dividendeService.Download(model, "Dividende.xlsx").subscribe(
          (response) => {
            this.downloadLoading = false;
          },
          (err) => {
            this.snackBarNotification.open(err.Message);
          }
        );
      }
    });
  }
  Add() {
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
            this.getPagedList(null);
          }
        }
      },
      "80%",
      "80%"
    );
  }
  Details(element: Dividende){
    super.Dialog(
      {
        element,
      },
      DetailsComponent,
      (result) => {},
      "80%",
      "80%"
    );
  }
  Validate(element: Dividende){
    const forValidate=true;
    super.Dialog(
      {
        element,
        forValidate,
      },
      DetailsComponent,
      (result) => {
        switch (result.status){
          case DialogResponseStatus.Success:
          this.ShowNotification(NOTIFICATION_VALIDATED_ELEMENT);
          this.getPagedList(null);
        }
      },
      "80%",
      "80%"
    );
  }
  Cancel(element: Dividende) {
    super.Dialog(
      {
        id: element.ID,
        service: this._dividendeService,
      },
      CancelComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_CANCELED_ELEMENT);
            this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }
  Audit(element: Dividende){
    super.Dialog(
      {
        project: "referential",
        entity: "DividendeAudit",
        service: this._dividendeAuditService,
        id: element.ID,
        title: "Dividende/droit",
      },
      AuditComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
            this.getPagedList(null);
          }
        }
      },
      "80%"
    );
  }
  Edit(element: Dividende){
    super.Dialog(
      {
        element,
      },
      EditComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
            this.getPagedList(null);
          }
        }
      },
      "80%",
      "80%"
    );
  }
  Delete(element: Dividende){
    super.Dialog(
      {
        id: element.ID,
        service: this._dividendeService,
      },
      DeleteComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
            this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }
 
}
