import { Component } from '@angular/core';
import { FundingCurveSWAPSearchModelDto, SwapCurveSearchCriteria } from '../models/search/swap-curve-search-criteria.model';
import { Title } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { ActivatedRoute } from '@angular/router';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { SwapCurveService } from '../services/swap-curve.service';
import * as Titles from "../../common/strings";
import { PageEvent } from '@angular/material/paginator';
import { takeUntil } from 'rxjs/operators';
import { FundingCurveSWAP } from '../models/swap-curve';
import { Currency, CurrencyMap } from '../../common/enums/currency.enum';
import { DetailsComponent } from './dialogs/details/details.component';

@Component({
  selector: 'app-swap-curve',
  templateUrl: './swap-curve.component.html',
  styleUrls: ['./swap-curve.component.scss']
})
export class SwapCurveComponent extends PswCRUDComponent {
  searchCriteria:SwapCurveSearchCriteria;
  //list
  currencies = Currency;
  currenciesMap = CurrencyMap;
  curveNames:string[];
  constructor( private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService, 
    route: ActivatedRoute,
  private _curveService:SwapCurveService ){
      super(dialog, _sss, titleService, snackBarNotification, route);
      this.title = Titles.swapCurveTitle;
      this.displayedColumns = this.columns = [
        "Description",
        "TradeDate",
        "MaturityDate",
        "Rate",
        "Operations",
      ];
      this.searchCriteria = new SwapCurveSearchCriteria();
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
    this._curveService
      .GetPagedList(
        
        this.pageIndex(), this.pageSize
      
      )
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._curveService);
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
    /*this._curveService
      .GetAllCurrencies()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });*/
      this._curveService
      .GetAllCurveNames()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.curveNames = res;
      });
    }

    applySearchCriteria(event?: PageEvent) {
       super.applySearchCriteria(event);
       const fundingCurveCriteria:FundingCurveSWAPSearchModelDto=new FundingCurveSWAPSearchModelDto();
       fundingCurveCriteria.FundingCurveSWAPDto=this.searchCriteria.FundingCurveSWAPDto;
      if(this.searchCriteria.Currency){
        fundingCurveCriteria.FundingCurveSWAPDto.Currency=this.currenciesMap.get(this.searchCriteria.Currency) ;
        //Currency[this.searchCriteria.Currency];  
      }else{
        fundingCurveCriteria.FundingCurveSWAPDto.Currency="";
      }
      this._curveService
        .Search(fundingCurveCriteria, this.pageIndex(), this.pageSize)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this._curveService);
          },
          (err) => {
            this.isEmptyResults = true;
            this.listData.data = [];
            this.isLoadingResults = false;
          }
        ); 
      return event;
    }

    Details(element: FundingCurveSWAP){
      super.Dialog(
        {
          element,
        },
        DetailsComponent,
        (result) => {
        
        },
        "45%"
      );
    }

}
