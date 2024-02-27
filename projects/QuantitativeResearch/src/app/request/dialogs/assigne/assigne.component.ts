import { Component, OnInit, Inject, Input } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RequestService } from "../../services/request.service";
import { User } from "../../../users/models/user.model";
import { UserService } from "../../../users/services/user.service";
import { Request } from "../../models/request.model";
import { RequestStatus } from "src/app/core/models/enums/request-status.enum";
import { RequestComponent } from "../../request.component";
import { RequestDto, Action } from "../../models/request-dto.model";
import { StatusService } from "../../../status/services/status.service";
import { Status } from "../../../status/models/status.model";
import * as Strings from "../../../_helpers/helpers";

@Component({
  selector: "app-assigne",
  templateUrl: "./assigne.component.html",
  styleUrls: ["./assigne.component.scss"],
})
export class AssigneComponent implements OnInit {
  users: User[];
  UserID: number;
  r: RequestDto;
  status: Status[] = [];
  key: any;
  constructor(
    public dialogRef: MatDialogRef<AssigneComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requestService: RequestService,
    private _userService: UserService,
    private _statusService: StatusService
  ) {}

  ngOnInit() {
    this._requestService.GetById(this.data.element.ID).subscribe((res) => {
      this.r = new RequestDto(res);
      this.LoadUsers();
    });
    this._statusService.GetAll().subscribe((res) => {
      this.status = res;
    });
  }

  LoadUsers() {
    this._userService.GetPagedList(1, 999999999).subscribe((res) => {
      this.users = res.body.filter(
        (x) =>
          x.IsActif &&
          (x.Role.Name === Strings.Admin ||
            x.Role.Name === Strings.SuperAdmin ||
            (x.Role.Name === Strings.Agent &&
              (x.RequestTypeID === this.r.RequestTypeID ||
                x.RequestTypeID === null)))
      );
    });
  }

  submit() {
    if (this.UserID !== this.r.AgentID) {
      if (this.r.AgentID === null || this.r.AgentID === undefined) {
        this.r.action = Action.AssignTo;
      }
      this.r.AgentID = this.UserID;
      this.r.StatusID = this.status
        .filter((y) => y.Name === Strings.Submitted)
        .map((y) => y.ID)[0];

      this._requestService.Update(this.data.element.ID, this.r).subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          console.log(err);
          this.dialogRef.close(0);
        }
      );
    } else {
      this.dialogRef.close(2);
    }
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
