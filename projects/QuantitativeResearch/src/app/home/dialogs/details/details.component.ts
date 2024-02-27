import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  RequestStatus,
  RequestStatusMap,
} from "src/app/core/models/enums/request-status.enum";
import * as FileSaver from "file-saver";
import { ResponseService } from "../../../response/services/response.service";
import { Response } from "../../../response/models/response.model";
import { AttachmentService } from "../../../attachment/services/project.service";
import { Attachment } from "../../../attachment/models/attachment.model";
import { RequestService } from "../../../request/services/request.service";
import { Request } from "../../../request/models/request.model";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  requestStatusMap = RequestStatusMap;
  demande: Request;
  show = false;
  hasPj = false;
  Responses: Response[] = [];
  Attachments: any;
  size = 0;
  showResponse = false;
  showAttachment = false;
  panelOpenState = false;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _rService: RequestService,
    private _responseService: ResponseService,
    private _attachmentService: AttachmentService
  ) {}

  ngOnInit() {
    this.showDetails();
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  showDetails() {
    this._rService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.demande = res;
        if (this.demande.ProjectID) {
          this.show = !this.show;
        }

        this._responseService.GetPagedList(1, 99999999).subscribe(
          (y) => {
            this.Responses = y.body;
            this.Responses = this.Responses.filter(
              (xy) => xy.RequestID === this.data.element.ID
            );
            if (this.Responses.length !== 0) {
              this.showResponse = !this.showResponse;
            } else {
              this.showResponse = false;
            }
            this._attachmentService
              .GetByRequestId(this.data.element.ID)
              .subscribe((x) => {
                this.Attachments = x;
                if (this.Attachments.length !== 0) {
                  this.showAttachment = !this.showAttachment;
                }
              });
          },
          (err) => {
            this._attachmentService
              .GetByRequestId(this.data.element.ID)
              .subscribe((x) => {
                this.Attachments = x;
                if (this.Attachments.length !== 0) {
                  this.showAttachment = !this.showAttachment;
                }
              });
          }
        );
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }

  downloadFile(pj) {
    FileSaver.saveAs(pj.File, pj.Name);
  }

  escapeBreakline(str: string) {
    if (str !== null && str.includes("\n")) {
      return str.split("\n").join("<br />");
    } else {
      return str;
    }
  }
}
