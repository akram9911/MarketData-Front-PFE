import { Component, OnInit } from '@angular/core';
import { ClaimFactory } from './services/claim.service';
import { ActivatedRoute } from '@angular/router';
import { Claim } from './models/claim.model';
import { ClaimCategory, ClaimCategoryMap } from './models/claim-category.enum';
import { EditComponent } from './dialogs/edit/edit.component';
import { AddComponent } from './dialogs/add/add.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { MatLegacyDialog as MatDialog } from '@angular/material/legacy-dialog';
import { MatLegacyTableDataSource as MatTableDataSource } from '@angular/material/legacy-table';
import { ConfigRoleComponent } from './dialogs/config-role/config-role.component';

@Component({
  selector: "app-claims",
  templateUrl: "./claims.component.html",
  styleUrls: ["./claims.component.scss"],
})
export class ClaimsComponent implements OnInit {
  title = "";
  /**
   * Mat Table DataSource
   */
  listData;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = ["ID", "Name", "Operations"];

  expanded = false;

  _claimService: any;
  _claimCategory: ClaimCategory;

  constructor(
    private _claimFactory: ClaimFactory,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this._claimCategory = +params.get("category");
      this.title = ClaimCategoryMap.get(this._claimCategory);
      this._claimService = this._claimFactory.Get(this._claimCategory);

      if (this._claimService) {
        this.getAll();
      }
    });
    this._sss.setIsNavDisabled(false);
  }

  getAll() {
    this._claimService.getAll().subscribe(
      (res) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource<Claim>(res);
        this.isLoadingResults = false;
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      },
      () => {
        this.isLoadingResults = false;
      }
    );
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: any) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: any) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        category: this._claimCategory,
        element,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: any) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        category: this._claimCategory,
        element,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  /**
   * Add Dialog
   */
  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        category: this._claimCategory,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }


  RoleConfig() : void {
    const dialogRef = this.dialog.open(ConfigRoleComponent, {
      data: {},
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  /**
   * Show toast alert
   * @param message
   */
}
