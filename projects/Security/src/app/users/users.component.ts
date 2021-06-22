import { Component, OnInit } from "@angular/core";
import { User, ApplicationTypeMap } from "./models/user.model";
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
import { RoleConfigurationComponent } from "./dialogs/role-configuration/role-configuration.component";

@Component({
  selector: "app-users",
  templateUrl: "./users.component.html",
  styleUrls: ["./users.component.scss"],
})
export class UsersComponent implements OnInit {
  //Data Table Props
  listData: MatTableDataSource<User>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = [
    "Id",
    "UserName",
    "FirstName",
    "LastName",
    "Email",
    "ApplicationType",
    "Operations",
  ];

  expanded: boolean = false;

  applicationTypesMap = ApplicationTypeMap;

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
    this._userService.GetAll().subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.isLoadingResults = false;
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Addins(element: User) {
    const dialogRef = this.dialog.open(AddinsComponent, {
      data: {
        element: element,
      },
      width: "70%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Audit(element: User) {
    // const dialogRef = this.dialog.open(AuditComponent, {
    //   data: {
    //     element: element
    //   },
    //   width: "80%"
    // });
    // dialogRef.afterClosed().subscribe(result => {
    //   if (result === 1) {
    //     this.getPagedList(null);
    //     this.showNotification("Tenor restored");
    //   }
    // });
  }

  Edit(element: User) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
      },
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
      data: {
        element: element,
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
      data: {
        element: element,
      },
      width: "70%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  RoleProjectConfig(element: User) {
    const dialogRef = this.dialog.open(RoleConfigurationComponent, {
      data: {
        element: element,
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }
}
