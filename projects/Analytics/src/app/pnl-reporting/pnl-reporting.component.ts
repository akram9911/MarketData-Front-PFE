import { Component, OnInit } from '@angular/core';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { PnlReportingService } from 'projects/Analytics/src/app/pnl-reporting/services/pnl-reporting.service';
import {  PnlReportingResultFlatNode, PnlReportingResultNode, PnlReportingSearchCriteria, TREE_DATA } from './models/pnl-reporting-search-criteria.model';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { MatDialog } from "@angular/material/dialog";
import { Title } from '@angular/platform-browser';
import { MatSnackBar } from "@angular/material/snack-bar";
import { ActivatedRoute } from '@angular/router';
import { Folder } from 'projects/Deals/src/app/common/basic.model';
import { FolderService } from 'projects/Deals/src/app/common/basic.service';
import { takeUntil } from 'rxjs/operators';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { FlatTreeControl } from '@angular/cdk/tree';
@Component({
  selector: 'app-pnl-reporting',
  templateUrl: './pnl-reporting.component.html',
  styleUrls: ['./pnl-reporting.component.scss']
})
export class PnlReportingComponent extends PswCRUDComponent {
  isLoading = false
  expanded = false
  advancedSearch = true;
  searchCriteria: PnlReportingSearchCriteria;

  allFolders: Folder[] = [];
  constructor(

    private _pnlReportingService: PnlReportingService,
    private _folderService: FolderService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private titleService: Title,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);

    this.searchCriteria = new PnlReportingSearchCriteria();
    this.expanded = true;
    this.dataSource.data = TREE_DATA;
  }
  displayedColumns: string[] = ['Name', 'Daily', 'MonthToDate','YearToDate'];

  private transformer = (node: PnlReportingResultNode, level: number) => {
    return {
      expandable: !!node.Children && node.Children.length > 0,
      Name: node.Name,
      Daily: node.Daily,
      MonthToDate: node.MonthToDate,
      YearToDate: node.YearToDate,
      level: level,
    };
  }

  treeControl = new FlatTreeControl<PnlReportingResultFlatNode>(
    node => node.level, node => node.expandable);

  treeFlattener = new MatTreeFlattener(
    this.transformer, node => node.level,
    node => node.expandable, node => node.Children);
    dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);
  

  hasChild = (_: number, node: PnlReportingResultFlatNode) => node.expandable;

  ngOnInit(): void {
    super.ngOnInit();
    this.initLists();
  }
  initLists(): void {

    this._folderService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.allFolders = res;
      });

  }

  

}
