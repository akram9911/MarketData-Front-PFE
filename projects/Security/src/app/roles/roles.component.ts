import { Component, OnInit } from "@angular/core";
import { Role } from "./models/role.model";
import { RoleService } from "./services/role.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-roles",
  templateUrl: "./roles.component.html",
  styleUrls: ["./roles.component.scss"],
})
export class RolesComponent implements OnInit {
  title = "Roles";

  // Data Table Props
  listData: MatTableDataSource<Role>;
  isLoadingResults = true;
  isEmptyResults = false;
  displayedColumns: string[] = ["Id", "Name", "Operations"];

  expanded = false;

  constructor(
    private _roleService: RoleService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.titleService.setTitle("CDG Capital - Roles");
    this.getAll();
  }

  getAll() {
    this._roleService.GetAll().subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.isLoadingResults = false;
      },
      (err) => {
        console.log("Error");
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: Role) {}

  Audit(element: Role) {}

  Edit(element: Role) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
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

  Delete(element: Role) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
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

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {},
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }
}
