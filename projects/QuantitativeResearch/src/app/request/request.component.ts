import { Component, OnInit, ViewChild, ChangeDetectorRef } from "@angular/core";
import { AddComponent } from "./dialogs/add/add.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { Title } from "@angular/platform-browser";
import { RequestService } from "./services/request.service";
import { RequestStatusMap } from "src/app/core/models/enums/request-status.enum";
import { Request } from "./models/request.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import * as Consts from "src/app/core/common/consts";
import { ActivatedRoute } from "@angular/router";
import { RequestType } from "../type-request/models/requestType.model";
import { RequestTypeService } from "../type-request/services/requestType.service";
import { RequestStatus } from "src/app/core/models/enums/request-status.enum";
import { AssigneComponent } from "./dialogs/assigne/assigne.component";
import { RejectComponent } from "./dialogs/reject/reject.component";
import { ReplyComponent } from "./dialogs/reply/reply.component";
import { StatusService } from "../status/services/status.service";
import { Status } from "../status/models/status.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { RequestDto, Action } from "./models/request-dto.model";
import { UserService } from "../users/services/user.service";
import { RequestSearch } from "./models/requestSearch.model";
import { EmergencyLevel } from "../emergency-level/models/emergencylevel.model";
import { EmergencyLevelService } from "../emergency-level/services/emergency-level.service";
import { User } from "../users/models/user.model";
import * as moment from "moment";
import { SecurityClaimService } from "projects/Security/src/app/security-claims/services/security-claim.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import * as Strings from "../_helpers/helpers";
import { ExcelService } from "src/app/core/services/excel.service";
import { TicketTypeService } from "../ticket-type/services/ticketType.service";
import { TicketType } from "../ticket-type/models/ticketType.model";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator, LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyTabGroup as MatTabGroup } from "@angular/material/legacy-tabs";

@Component({
  selector: "app-request",
  templateUrl: "./request.component.html",
  styleUrls: ["./request.component.scss"],
})
export class RequestComponent implements OnInit {
  // Data Table Props
  notAssignedListData: MatTableDataSource<Request>;
  assignedListData: MatTableDataSource<Request>;
  finishedListData: MatTableDataSource<Request>;
  searchResultListData: MatTableDataSource<Request>;
  isLoadingResults = true;
  isEmptyResults = false;
  requestNotAssignedColumns: string[] = [];
  requestAssignedColumns: string[] = [];
  resolvedRequestColumns: string[] = [];
  searchResultColumns: string[] = [];
  securityClaim: SecurityClaim[] = [];
  show = false;
  Isclosed = false;
  countNotAssigned = 0;
  countsubmitted = 0;
  countfinished = 0;
  requestStatusMap = RequestStatusMap;
  IsSearch: boolean;
  startDate: Date;
  endDate: Date;
  NewRequests: string = Strings.NewRequests;
  AssignedRequests: string = Strings.AssignedRequests;
  FinishedRequests: string = Strings.FinishedRequests;
  RequestsSearched: string = Strings.RequestsSearched;

  Bug = Strings.Bug;
  Incident = Strings.Incident;
  Evolution = Strings.Evolution;
  Information = Strings.Information;

  // Pagination & Sort
  @ViewChild("MatPaginatorNotAssigned", { read: MatPaginator })
  paginatorNotAssigned: MatPaginator;
  @ViewChild("MatPaginatorAssigned", { read: MatPaginator })
  paginatorAssigned: MatPaginator;
  @ViewChild("MatPaginatorFinished", { read: MatPaginator })
  paginatorFinished: MatPaginator;
  @ViewChild("MatPaginatorResearched", { read: MatPaginator })
  paginatorResearched: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  lengthResearch = 0;
  pageSize = Consts.DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;
  label: string = null;
  status: Status[] = [];
  statusAll: Status[] = [];
  statusToShowID: number[] = [];
  request: Request = new Request();
  requestDto: RequestDto;
  role: string;
  state = Strings.NewRequests;

  expanded = false;

  selectedTypeID: number;
  selectedValue: string;
  selectedType: RequestType;
  selectedTypes: RequestType[] = [];

  searchCriteria: RequestSearch;
  emergencylevels: EmergencyLevel[] = [];
  users: User[] = [];
  TicketTypes: TicketType[] = [];

  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;

  @ViewChild("tabs_group", { read: MatTabGroup })
  tabs_group: MatTabGroup;

  constructor(
    private _rService: RequestService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private route: ActivatedRoute,
    private _typeRequestService: RequestTypeService,
    private _statusService: StatusService,
    private _userService: UserService,
    private _emergencylevelService: EmergencyLevelService,
    private _authService: AuthenticationService,
    private _ticketTypeService: TicketTypeService,
    private _excelService: ExcelService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.searchCriteria = new RequestSearch();
    if (this._authService.currentUserValue) {
      this.claims = this._authService.currentUserValue.claims;
    }
    if (this.claims &&
      this.claims.length>0 &&
      this.claims.find((x) => x.Datas.find((y) => y.Key === Strings.Role))
    ) {
      this.claimsData = this.claims
        .find((x) => x.Datas.find((y) => y.Key === Strings.Role))
        .Datas.find((res) => res.Key === Strings.Role);
    }

    this.route.paramMap.subscribe((res) => {
      this.GetStatus();
      this.GetTicketType();
      this.selectedTypeID = res.get("type") == "platform" ? 1 : 2;
      this.notAssignedListData = new MatTableDataSource([]);
      this.assignedListData = new MatTableDataSource([]);
      this.finishedListData = new MatTableDataSource([]);
      this.searchResultListData = new MatTableDataSource([]);
      this.finishedListData.paginator = this.paginatorFinished;
      this.notAssignedListData.paginator = this.paginatorNotAssigned;
      this.assignedListData.paginator = this.paginatorAssigned;
      this.searchResultListData.paginator = this.paginatorResearched;

      this._typeRequestService.GetPagedList(1, 1000).subscribe((res) => {
        this.selectedTypes = res.body;
        if (this.selectedTypeID === 1) {
          this.selectedType = this.selectedTypes.find(
            (x) => x.DisplayName === Strings.Support
          );
        } else {
          this.selectedType = this.selectedTypes.find(
            (x) => x.DisplayName === Strings.Recherche
          );
        }
        this.loadTable(null);
      });

      this.pageSize = Consts.DEFAULT_PAGE_SIZE;
      this.selectType();
    });

    this.titleService.setTitle("CDG Capital - Demandes");
    this._sss.setIsNavDisabled(false);
    this.loadFilterItem();
    this.IsSearch = false;
  }

  GetTicketType() {
    this._ticketTypeService.GetAll().subscribe((res) => {
      this.TicketTypes = res;
    });
  }

  // Tabs Tab changed Event Handler
  loadTable(event) {
    if (event) {
      this.label = event.tab.textLabel;
    } else {
      this.label = Strings.NewRequests;
    }
    this.loadPage(null);
  }

  loadFilterItem() {
    // this.GetAllStatus();
    this._emergencylevelService.GetAll().subscribe((res) => {
      this.emergencylevels = res;
    });

    this._userService.GetAll().subscribe((res) => {
      this.users = res.filter((x) => x.IsActif === true);
    });
  }

  // Mat Table Pagination
  loadPage(event) {
    this.searchCriteria.Title = "";
    this.searchCriteria.Direction = "";
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.isEmptyResults = false;
    if (this.label === Strings.NewRequests) {
      this.statusToShowID = [
        this.status.find((x) => x.Name === Strings.Open).ID,
      ];
      this._rService
        .GetPagedList(
          this.selectedType.ID,
          this.pageIndexNotAssigned(),
          this.pageSize,
          this.statusToShowID
        )
        .subscribe(
          (result) => {
            this.notAssignedListData = new MatTableDataSource(result.body);
            this.notAssignedListData.sort = this.sort;
            this.updateLength(this.statusToShowID);
            this.changeDetector.detectChanges();
          },
          (err) => {
            this.notAssignedListData = new MatTableDataSource([]);
            this.isEmptyResults = true;
            this.isLoadingResults = false;
            this.length = 0;
          }
        );
    }
    if (this.label === Strings.AssignedRequests) {
      this.statusToShowID = this.status
        .filter(
          (y) => y.Name === Strings.Submitted || y.Name === Strings.InProgress
        )
        .map((y) => y.ID);
      this._rService
        .GetPagedList(
          this.selectedType.ID,
          this.pageIndexAssigned(),
          this.pageSize,
          this.statusToShowID
        )
        .subscribe(
          (result) => {
            this.assignedListData = new MatTableDataSource(result.body);
            this.assignedListData.sort = this.sort;
            this.updateLength(this.statusToShowID);
            this.changeDetector.detectChanges();
          },
          (err) => {
            this.assignedListData = new MatTableDataSource([]);
            this.isEmptyResults = true;
            this.isLoadingResults = false;
            this.length = 0;
          }
        );
    }
    if (this.label === Strings.FinishedRequests) {
      this.statusToShowID = this.status
        .filter(
          (y) =>
            y.Name === Strings.Resolved ||
            y.Name === Strings.Rejected ||
            y.Name === Strings.Closed
        )
        .map((y) => y.ID);
      this._rService
        .GetPagedList(
          this.selectedType.ID,
          this.pageIndexFinished(),
          this.pageSize,
          this.statusToShowID
        )
        .subscribe(
          (result) => {
            this.finishedListData = new MatTableDataSource(result.body);
            this.finishedListData.sort = this.sort;
            this.updateLength(this.statusToShowID);
            this.changeDetector.detectChanges();
          },
          (err) => {
            this.finishedListData = new MatTableDataSource([]);
            this.isEmptyResults = true;
            this.isLoadingResults = false;
            this.length = 0;
          }
        );
    }
    if (this.label === Strings.RequestsSearched) {
      this.lengthResearch = 0;
      this.searchResultListData = new MatTableDataSource([]);
    }
  }

  /**
   * Update the pagination current index
   */
  private pageIndexNotAssigned(): number {
    if (this.paginatorNotAssigned != null) {
      return this.paginatorNotAssigned.pageIndex + 1;
    }
    return 1;
  }

  private pageIndexAssigned(): number {
    if (this.paginatorAssigned != null) {
      return this.paginatorAssigned.pageIndex + 1;
    }
    return 1;
  }

  private pageIndexResearched(): number {
    if (this.paginatorResearched != null) {
      return this.paginatorResearched.pageIndex + 1;
    }
    return 1;
  }

  private pageIndexFinished(): number {
    if (this.paginatorFinished != null) {
      return this.paginatorFinished.pageIndex + 1;
    }
    return 1;
  }

  GetStatus() {
    this._statusService.GetAll().subscribe((x) => {
      this.status = x;
    });
  }

  GetAllStatus() {
    this._statusService.GetAllStatus().subscribe((x) => {
      this.statusAll = x;
    });
  }
  getSearch() {
    return { "hide-tab": this.IsSearch };
  }
  Filtrer($event) {
    this.IsSearch = true;
    this.isLoadingResults = true;
    if ($event != null) {
      this.pageSize = $event.pageSize;
    }
    this.isEmptyResults = false;
    this.searchCriteria.RequestTypeID = this.selectedType.ID;
    this._rService
      .Search(
        this.searchCriteria,
        this.pageIndexResearched(),
        this.pageSize,
        this.startDate,
        this.endDate
      )
      .subscribe(
        (res) => {
          this.searchResultListData = new MatTableDataSource(res.body);
          this.searchResultListData.sort = this.sort;

          this.updateLengthSearch(this.startDate, this.endDate);
          this.changeDetector.detectChanges();
        },
        (err) => {
          this.searchResultListData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
          this.lengthResearch = 0;
        }
      );
  }

  DeleteFilter() {
    this.IsSearch = false;
    this.expanded = false;
    this.searchResultListData = new MatTableDataSource([]);
    this.searchCriteria.Title = "";
    this.searchCriteria.RequestTypeID = null;
    this.searchCriteria.AgentID = null;
    this.searchCriteria.UserID = null;
    this.searchCriteria.Direction = "";
    this.searchCriteria.EmergencyLevelID = null;
    this.searchCriteria.StatusID = null;
    this.startDate = null;
    this.endDate = null;

    this.length = 0;
    this.changeDetector.detectChanges();
    this.loadTable(null);
  }

  private updateLength(statuses: number[]) {
    this._rService
      .GetPagedList(this.selectedTypeID, 1, 99999999, statuses)
      .subscribe((res) => {
        this.length = res.body.length;
      });
  }

  private updateLengthSearch(start: Date, end: Date) {
    this._rService
      .Search(this.searchCriteria, 1, 999999999999, start, end)
      .subscribe((res) => {
        this.lengthResearch = res.body.length;
      });
  }

  private selectType() {
    if (this.selectedTypeID === 1) {
      this.requestNotAssignedColumns = [
        "Title",
        "Priority",
        "Direction",
        "Status",
        "Type",
        "Project",
        "Project details",
        "Creator",
        "Operations",
      ];
      this.requestAssignedColumns = [
        "Title",
        "Priority",
        "Direction",
        "Type",
        "Status",
        "Project",
        "Project details",
        "Creator",
        "Agent",
        "Operations",
      ];
      this.resolvedRequestColumns = [
        "Title",
        "Direction",
        "Type",
        "Project",
        "Creator",
        "Agent",
        "Status",
        "Operations",
      ];
      this.searchResultColumns = [
        "Title",
        "Priority",
        "Direction",
        "Type",
        "Status",
        "Project",
        "Project details",
        "Creator",
        "Agent",
        "Operations",
      ];
    } else {
      this.requestNotAssignedColumns = [
        "Title",
        "Priority",
        "Direction",
        "Type",
        "Status",
        "Quantitative research type",
        "Creator",
        "Operations",
      ];
      this.requestAssignedColumns = [
        "Title",
        "Priority",
        "Direction",
        "Type",
        "Status",
        "Quantitative research type",
        "Creator",
        "Agent",
        "Operations",
      ];
      this.resolvedRequestColumns = [
        "Title",
        "Direction",
        "Type",
        "Quantitative research type",
        "Creator",
        "Agent",
        "Status",
        "Operations",
      ];
      this.searchResultColumns = [
        "Title",
        "Priority",
        "Direction",
        "Type",
        "Status",
        "Quantitative research type",
        "Creator",
        "Agent",
        "Operations",
      ];
    }
  }

  exportDataset() {
    switch (this.tabs_group.selectedIndex) {
      case 0:
        // Case : New Requests
        this._excelService.exportAsExcelFile(
          this.notAssignedListData.data.map((x) => {
            if (x.RequestType.DisplayName === Strings.Support) {
              return {
                Title: x.Title,
                "Request Type": x.RequestType.DisplayName,
                Priority: x.EmergencyLevel.Label,
                Direction: x.Direction,
                Status: x.Status.DisplayName,
                Description: x.Subject,
                Creator: x.User.Login,
                Category: x.Project.Name,
                Project: x.ProjectType.TypeName,
              };
            } else {
              return {
                Title: x.Title,
                "Request Type": x.RequestType.DisplayName,
                Priority: x.EmergencyLevel.Label,
                Direction: x.Direction,
                Status: x.Status.DisplayName,
                Description: x.Subject,
                Creator: x.User.Login,
                "Quantitative research type": x.QuantitativeResearchType.Label,
              };
            }
          }),
          "requests"
        );
        break;
      case 1:
        // Case : Requests in progress
        this._excelService.exportAsExcelFile(
          this.assignedListData.data.map((x) => {
            if (x.RequestType.DisplayName === Strings.Support) {
              return {
                Title: x.Title,
                "Request Type": x.RequestType.DisplayName,
                Priority: x.EmergencyLevel.Label,
                Direction: x.Direction,
                Status: x.Status.DisplayName,
                Description: x.Subject,
                Creator: x.User.Login,
                Agent: x.Agent.Login,
                Category: x.Project.Name,
                Project: x.ProjectType.TypeName,
              };
            } else {
              return {
                Title: x.Title,
                "Request Type": x.RequestType.DisplayName,
                Priority: x.EmergencyLevel.Label,
                Direction: x.Direction,
                Status: x.Status.DisplayName,
                Description: x.Subject,
                Creator: x.User.Login,
                Agent: x.Agent.Login,
                "Quantitative research type": x.QuantitativeResearchType.Label,
              };
            }
          }),
          "requests"
        );
        break;
      case 2:
        // Case : Finished requests
        this._excelService.exportAsExcelFile(
          this.finishedListData.data.map((x) => {
            if (x.RequestType.DisplayName === Strings.Support) {
              return {
                Title: x.Title,
                "Request Type": x.RequestType.DisplayName,
                Priority: x.EmergencyLevel.Label,
                Direction: x.Direction,
                Status: x.Status.DisplayName,
                Description: x.Subject,
                Creator: x.User.Login,
                Agent: x.Agent != null ? x.Agent.Login : "(Non affectée)",
                Category: x.Project.Name,
                Project: x.ProjectType.TypeName,
              };
            } else {
              return {
                Title: x.Title,
                "Request Type": x.RequestType.DisplayName,
                Priority: x.EmergencyLevel.Label,
                Direction: x.Direction,
                Status: x.Status.DisplayName,
                Description: x.Subject,
                Creator: x.User.Login,
                Agent: x.Agent != null ? x.Agent.Login : "(Non affectée)",
                "Quantitative research type": x.QuantitativeResearchType.Label,
              };
            }
          }),
          "requests"
        );
        break;
      default:
        break;
    }
  }

  minifyString(str: string) {
    if (str.length > 19) {
      return str.slice(0, 14) + " ...";
    }
    return str;
  }

  escapeBreakline(str: string) {
    if (str.includes("\n")) {
      return str.split("\n").join("<br />");
    } else {
      return str;
    }
  }

  Details(element: Request) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element,
        columns: this.requestNotAssignedColumns,
      },
      width: "80%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
      }
    });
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
        this.loadPage(null);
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
      height: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
        this.showNotification("La demande a été bien rejetée");
      }
    });
  }

  Cloturer(element) {
    if (
      element.StatusID !==
      this.status.filter((y) => y.Name === Strings.Closed).map((y) => y.ID)[0]
    ) {
      this._rService.GetById(element.ID).subscribe((x) => {
        this.request = x;
        this.requestDto = new RequestDto(this.request);
        this.requestDto.StatusID = this.status
          .filter((y) => y.Name === Strings.Closed)
          .map((y) => y.ID)[0];
        this.requestDto.action = Action.Close;
        this._rService.Update(element.ID, this.requestDto).subscribe((x) => {
          this.showNotification("la demande est bien clôturée");
          this.loadPage(null);
        });
      });
    } else {
      this.loadPage(null);
    }
  }

  Repondre(element: Request) {
    const dialogRef = this.dialog.open(ReplyComponent, {
      data: {
        element,
      },
      autoFocus: false,
      width: "40%",
      height: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
        this.showNotification("Une nouvelle réponse a été ajoutée");
      }
    });
  }

  Audit(element: Request) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element,
      },
      width: "98%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
        this.showNotification("la demande a été bien restorée");
      }
    });
  }

  Edit(element: Request) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element,
        columns: this.requestNotAssignedColumns,
      },
      autoFocus: false,
      width: "40%",
      height: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
        this.showNotification("La demande est bien modifiée");
      }
    });
  }

  Delete(element: Request) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element,
      },
      autoFocus: false,
      width: "40%",
      height: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
        this.showNotification("la demande a été supprimée");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        columns: this.requestNotAssignedColumns,
      },
      autoFocus: false,
      width: "40%",
      height: "80%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.loadPage(null);
        this.showNotification("Une nouvelle demande a été crée");
      } else if (result === 0) {
        this.showNotification("Erreur de création!");
      }
    });
  }

  // Toast
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000,
    });
  }
}
