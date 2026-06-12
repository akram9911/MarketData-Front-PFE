import { Component, OnInit } from "@angular/core";
import { User, ApplicationTypeMap, ApplicationType } from "./models/user.model";
import { UserService } from "./services/user.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddinsComponent } from "./dialogs/addins/addins.component";
import { ClaimsManagementComponent } from "./dialogs/claims-management/claims-management.component";
import { AddComponent } from "./dialogs/add/add.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";

@Component({
  selector: "app-users",
  templateUrl: "./users.component.html",
  styleUrls: ["./users.component.scss"],
})
export class UsersComponent implements OnInit {
  listData: MatTableDataSource<User> = new MatTableDataSource<User>([]);
  isLoadingResults = true;
  isEmptyResults = false;

  displayedColumns: string[] = [
    "Id",
    "UserName",
    "FirstName",
    "LastName",
    "Email",
    "ApplicationType",
    "Operations",
  ];

  expanded = false;
  applicationTypesMap = ApplicationTypeMap;

  totalUsers = 0;
  activeUsers = 0;
  inactiveUsers = 0;
  platformWebUsers = 0;
  apiUsers = 0;
  addinUsers = 0;

  constructor(
    private _userService: UserService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.titleService.setTitle("CDG Capital - Users");
    this.getAll();
  }

  getAll() {
    this.isLoadingResults = true;

    this._userService.GetAll().subscribe(
      (response) => {
        this.isEmptyResults = response.length === 0;
        this.listData = new MatTableDataSource(response);
        this.calculateStats(response);
        this.isLoadingResults = false;
      },
      (err) => {
        this.listData = new MatTableDataSource([]);
        this.resetStats();
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  calculateStats(users: User[]) {
    this.totalUsers = users.length;
    this.activeUsers = users.filter((u) => u.Active === true).length;
    this.inactiveUsers = users.filter((u) => u.Active === false).length;

    this.platformWebUsers = users.filter(
      (u) => u.ApplicationType === ApplicationType.PlatformWeb
    ).length;

    this.apiUsers = users.filter(
      (u) => u.ApplicationType === ApplicationType.Api
    ).length;

    this.addinUsers = users.filter(
      (u) => u.ApplicationType === ApplicationType.Addin
    ).length;
  }

  resetStats() {
    this.totalUsers = 0;
    this.activeUsers = 0;
    this.inactiveUsers = 0;
    this.platformWebUsers = 0;
    this.apiUsers = 0;
    this.addinUsers = 0;
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Addins(element: User) {
    const dialogRef = this.dialog.open(AddinsComponent, {
      data: { element },
      width: "70%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Edit(element: User) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: { element },
      width: "70%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Delete(element: User) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: { element },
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
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Claims(element: User) {
    const dialogRef = this.dialog.open(ClaimsManagementComponent, {
      data: { element },
      width: "70%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }
}