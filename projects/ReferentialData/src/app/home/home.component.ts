import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { CorporateActionService } from "../corporate-action/services/corporate-action.service";
import { BondService } from "../bonds/services/bond.service";
import { EquityService } from "../actions/services/equity.service";
import { Bond } from "../bonds/models/bond.model";
import { Equity } from "../actions/models/equity.model";

import { EditComponent } from "../bonds/dialogs/edit/edit.component";
import { DetailsComponent } from "../bonds/dialogs/details/details.component";
import { AuditComponent } from "../bonds/dialogs/audit/audit.component";
import { DeleteComponent } from "../bonds/dialogs/delete/delete.component";

import { EditComponent as ActionEditComponent } from "../actions/dialogs/edit/edit.component";
import { DetailsComponent as ActionDetailsComponent } from "../actions/dialogs/details/details.component";
import { AuditComponent as ActionAuditComponent } from "../actions/dialogs/audit/audit.component";
import { DeleteComponent as ActionDeleteComponent } from "../actions/dialogs/delete/delete.component";
import { GeneralInfoService } from "./services/general-info.service";
import { MajorStats } from "./models/major.stats.model";
import { ContributorDto } from "./models/contributor-dto.model";
import { GeneralInfoErrorService } from "./services/general-info-error.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { forkJoin } from "rxjs";
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent extends TerminateComponent implements OnInit {
  constructor(
    private _sss: SidebarStateService,
    private _equityservice: EquityService,
    private _ostService: CorporateActionService,
    private _bondService: BondService,
    private _generalInfoService : GeneralInfoService,
    private dialog: MatDialog
  ) {
    super();
  }

  isLoadingResults = false;
  error;

  bondCount = 0;
  ostCount = 0;
  equityCount = 0;

  lastBonds: MatTableDataSource<Bond>;
  bondCols = [
    "ISIN",
    "Name",
    "Issuer",
    "CouponRate",
    "MaturityDate",
    "IsValid",
    "Operations",
  ];

  lastEquities: MatTableDataSource<Equity>;
  equityCols = [
    "ISIN",
    "Currency",
    "Ticker",
    "Name",
    "Issuer",
    "ActionType",
    "Operations",
  ];

  majorStats: MajorStats;

  //TODO : Jhandle erros and progress bars + Memory leaks

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.initCounts();
    this.fillLists();
  }

  fillLists() {
    this.isLoadingResults = true;
    forkJoin([
      this._bondService.GetPagedList(1, 5).pipe(takeUntil(this._destroyed$)),
      this._equityservice.GetPagedList(1, 5).pipe(takeUntil(this._destroyed$)),
    ])
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.lastBonds = new MatTableDataSource(res[0].body);
          this.lastEquities = new MatTableDataSource(res[1].body);
        },
        (err) => {
          this.error = err;
        },
        () => {
          this.isLoadingResults = false;
        }
      );

    // this.generalInfoService
    //   .GetTopContributors(
    //     new ContributorDto({
    //       Instrument: ["CorporateAction"],
    //       Operation: ["INSERT"],
    //       startDate: "20200818T000000",
    //       endDate: "20200819T000000",
    //       NumberOfOutputUsers: 5,
    //     })
    //   )
    //   .pipe(takeUntil(this._destroyed$))
    //   .subscribe((res) => {
    //     console.log(res);
    //   });
  }

  initCounts() {
    this.isLoadingResults = true;
    forkJoin([
      this._bondService.Count(),
      this._equityservice.Count(),
      this._ostService.Count(),
      this._generalInfoService.GetMajorStats()
    ])
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.bondCount = res[0];
          this.equityCount = res[1];
          this.ostCount = res[2];
          this.majorStats = res[3];
        },
        (err) => {
          this.error = err;
        },
        () => {
          this.isLoadingResults = false;
        }
      );
  }

  /**
   * Details Dialog
   * @param element
   */
  DetailsBond(element: Bond) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: element,
      width: "80%",
      height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  AuditBond(element: Bond) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: element,
      width: "80%",
      height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  EditBond(element: Bond) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: element,
      width: "80%",
      height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  DeleteBond(element: Bond) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: element,
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Details Dialog
   * @param element
   */
  DetailsAction(element: Equity) {
    const dialogRef = this.dialog.open(ActionDetailsComponent, {
      data: {
        element: element,
      },
      width: "60%",
      height : "80%"

    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  AuditAction(element: Equity) {
    const dialogRef = this.dialog.open(ActionAuditComponent, {
      data: element,
      width: "80%",
      height : "80%"

    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  EditAction(element: Equity) {
    const dialogRef = this.dialog.open(ActionEditComponent, {
      data: {
        element: element,
      },
      width: "80%",
      height : "80%"

    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  DeleteAction(element: Equity) {
    const dialogRef = this.dialog.open(ActionDeleteComponent, {
      data: {
        element: element,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.fillLists();
      }
    });
  }
}
