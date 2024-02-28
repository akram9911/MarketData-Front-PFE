import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { RequestService } from "../request/services/request.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import * as Strings from "../_helpers/helpers";
import { Request } from "../request/models/request.model";
import { ActivatedRoute } from "@angular/router";
import { RequestSearch } from "../request/models/requestSearch.model";
import { StatusService } from "../status/services/status.service";
import { Status } from "../status/models/status.model";
import { RequestType } from "../type-request/models/requestType.model";
import { RequestTypeService } from "../type-request/services/requestType.service";
import { AssigneComponent } from "./dialogs/assigne/assigne.component";
import { RejectComponent } from "./dialogs/reject/reject.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  supportOpen = 0;
  requestNotAssignedColumns: string[] = [];
  supportInProgress = 0;
  supportFinished = 0;
  rechercheOpen = 0;
  rechercheInProgress = 0;
  rechercheFinished = 0;
  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;
  claimsDataRole: SecurityClaimData[] = [];
  seuil: any = 0;
  Role: any = "Client";
  Support: string = Strings.Support;
  Recherche: string = Strings.Recherche;
  notAssignedListData: MatTableDataSource<Request> = new MatTableDataSource();
  isLoadingResults = true;
  isEmptyResults = false;
  length = 0;
  status: Status[] = [];
  requestType: RequestType[] = [];
  requestOpen = new RequestSearch();
  supportID: number = null;
  researchID: number = null;

  Bug = Strings.Bug;
  Incident = Strings.Incident;
  Evolution = Strings.Evolution;
  Information = Strings.Information;

  constructor(
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _authService: AuthenticationService,
    private _rService: RequestService,
    private _statusService: StatusService,
    private _requestTypeService: RequestTypeService,
    private route: ActivatedRoute
  ) {
    this._sss.setIsNavDisabled(false);
  }

  ngOnInit() {
    if (this._authService.currentUserValue) {
      this.claims = this._authService.currentUserValue.claims;
    }

    if (this.claims &&
      this.claims.length>0 &&
      this.claims.find((x) => x.Datas.find((y) => y.Key === Strings.Seuil))
    ) {
      this.claimsData = this.claims
        .find((x) => x.Datas.find((y) => y.Key === Strings.Seuil))
        .Datas.find((res) => res.Key === Strings.Seuil);
    }
    if (this.claims &&
      this.claims.length>0 &&
      this.claims.find((x) => x.Datas.find((y) => y.Key === Strings.Role))
    ) {
      this.claims.map((x) => {
        x.Datas.forEach((d) => {
          if (d.Key === Strings.Role && d.Value === Strings.Admin) {
            this.Role = "Admin";
          }
        });
      });
      // this.claimsDataRole = this.claims.find(x => x.Datas.find(y => y.Key === Strings.Role)).Datas.find(res => res.Key === Strings.Role);
    }
    this.seuil = this.claimsData.Value;

    this.loadStatus();
  }

  loadStatus() {
    this._statusService.GetAll().subscribe((res) => {
      this.status = res;
      this.loadRequestType();
    });
  }

  loadRequestType() {
    this._requestTypeService.GetAll().subscribe((res) => {
      this.requestType = res;
      this.supportID = this.requestType
        .filter((y) => y.Name === Strings.Support)
        .map((y) => y.ID)[0];
      this.researchID = this.requestType
        .filter((y) => y.Name === Strings.Recherche)
        .map((y) => y.ID)[0];
      this.getSupportRequestCount();
      this.getRechercheRequestCount();
      this.loadData();
    });
  }

  getSupportRequestCount() {
    this._rService
      .Count(this.supportID, [
        this.status.find((y) => y.Name === Strings.Open).ID,
      ])
      .subscribe((res) => {
        this.supportOpen = res;
      });

    this._rService
      .Count(
        this.supportID,
        this.status
          .filter(
            (y) => y.Name === Strings.Submitted || y.Name === Strings.InProgress
          )
          .map((y) => y.ID)
      )
      .subscribe((res) => {
        this.supportInProgress = res;
      });

    this._rService
      .Count(
        this.supportID,
        this.status
          .filter(
            (y) =>
              y.Name === Strings.Closed ||
              y.Name === Strings.Resolved ||
              y.Name === Strings.Rejected
          )
          .map((y) => y.ID)
      )
      .subscribe((res) => {
        this.supportFinished = res;
      });
  }

  getRechercheRequestCount() {
    this._rService
      .Count(
        this.researchID,
        this.status.filter((y) => y.Name === Strings.Open).map((y) => y.ID)
      )
      .subscribe((res) => {
        this.rechercheOpen = res;
      });

    this._rService
      .Count(
        this.researchID,
        this.status
          .filter(
            (y) => y.Name === Strings.Submitted || y.Name === Strings.InProgress
          )
          .map((y) => y.ID)
      )
      .subscribe((res) => {
        this.rechercheInProgress = res;
      });

    this._rService
      .Count(
        this.researchID,
        this.status
          .filter(
            (y) =>
              y.Name === Strings.Closed ||
              y.Name === Strings.Resolved ||
              y.Name === Strings.Rejected
          )
          .map((y) => y.ID)
      )
      .subscribe((res) => {
        this.rechercheFinished = res;
      });
  }

  loadData() {
    this.notAssignedListData = new MatTableDataSource([]);
    if (this.Role === Strings.Admin) {
      this.requestNotAssignedColumns = [
        "Title",
        "Request Type",
        "Priority",
        "Type",
        "Direction",
        "Project",
        "Project details",
        "Quantitative research type",
        "Creator",
        "Operations",
      ];
    } else {
      this.requestNotAssignedColumns = [
        "Title",
        "Request Type",
        "Priority",
        "Type",
        "Direction",
        "Project",
        "Project details",
        "Quantitative research type",
        "Creator",
      ];
    }

    this.requestOpen.StatusID = this.status
      .filter((y) => y.Name === Strings.Open)
      .map((y) => y.ID)[0];
    this.requestOpen.Title = "";
    this.requestOpen.RequestTypeID = null;
    this.requestOpen.Direction = "";
    this._rService.Search(this.requestOpen, 1, 5, null, null).subscribe(
      (result) => {
        this.notAssignedListData = new MatTableDataSource(result.body);
        this.length = result.body.length;
      },
      (err) => {
        this.notAssignedListData = new MatTableDataSource([]);
      }
    );
  }

  Affecter(element: Request) {
    const dialogRef = this.dialog.open(AssigneComponent, {
      data: {
        element,
        columns: this.requestNotAssignedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadRequestType();
        this.showNotification("la demande a été bien afféctée");
      } else if (result === 2) {
        this.showNotification(
          "La demande est déjà affectée à cet utilistateur"
        );
      }
    });
  }

  Rejecter(element: Request) {
    const dialogRef = this.dialog.open(RejectComponent, {
      data: {
        element,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadRequestType();
        this.showNotification("La demande a été bien rejetée");
      }
    });
  }

  Details(element: Request) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element,
        columns: this.requestNotAssignedColumns,
      },
      width: "40%",
      height: "90%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadRequestType();
      }
    });
  }

  escapeBreakline(str: string) {
    if (str.includes("\n")) {
      return str.split("\n").join("<br />");
    } else {
      return str;
    }
  }

  minifyString(str: string) {
    if (str.length > 19) {
      return str.slice(0, 14) + " ...";
    }
    return str;
  }

  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000,
    });
  }
}
