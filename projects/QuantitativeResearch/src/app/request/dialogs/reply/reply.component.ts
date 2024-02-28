import {
  Component,
  OnInit,
  Inject,
  ViewChild,
  ElementRef,
} from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ResponseService } from "../../../response/services/response.service";
import { Response, Action } from "../../../response/models/response.model";
import { Request } from "../../models/request.model";
import { UntypedFormGroup } from "@angular/forms";
import { Attachment } from "../../../attachment/models/attachment.model";
import { AttachmentService } from "../../../attachment/services/project.service";
import { RequestStatus } from "src/app/core/models/enums/request-status.enum";
import { RequestService } from "../../services/request.service";
import { StatusService } from "../../../status/services/status.service";
import { Status } from "../../../status/models/status.model";
import { RequestDto } from "../../models/request-dto.model";
import * as Strings from "../../../_helpers/helpers";

@Component({
  selector: "app-reply",
  templateUrl: "./reply.component.html",
  styleUrls: ["./reply.component.scss"],
})
export class ReplyComponent implements OnInit {
  response: Response;
  description: string;
  r: Request;
  requestDto: RequestDto;
  count = 0;

  statusId: number;
  constructor(
    public dialogRef: MatDialogRef<ReplyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _responseService: ResponseService,
    private _requestService: RequestService,
    private _attachmentService: AttachmentService,
    private _statusService: StatusService
  ) {}

  uploadForm: UntypedFormGroup;

  file: File;
  show = false;
  formData = new FormData();
  requestID: number;
  subject = "";
  title = "";

  @ViewChild("fileInput", {})
  fileInput: ElementRef;

  newAttachement: Attachment = null;
  attachments: Attachment[] = [];
  statusList: Status[] = [];

  ngOnInit() {
    this.response = new Response();
    this.r = new Request();
    this.r = this.data.element;
    this._statusService.GetAllStatus().subscribe((res) => {
      this.statusList = res;
    });
    this._responseService.GetAll().subscribe((res) => {
      this.count = res.filter(
        (x) => x.RequestID === this.data.element.ID
      ).length;
      this.count++;
    });
  }

  onSelectFile(event) {
    if (event.target.files && event.target.files.length > 0) {
      this.file = event.target.files[0];
      this.newAttachement = new Attachment(this.file.name, this.file.type);
    }
  }

  selectFile(): void {
    this.fileInput.nativeElement.click();
  }

  AddFile() {
    if (this.newAttachement != null) {
      const reader = new FileReader();
      reader.readAsArrayBuffer(this.file);
      const bytearr = [];
      reader.onloadend = (e) => {
        this.newAttachement.Descriptive = this.description;
        this.newAttachement.RequestID = this.r.ID;
        const arr = new Uint8Array(reader.result as ArrayBuffer);
        for (let index = 0; index < arr.length; index++) {
          bytearr.push(arr[index]);
        }
        this.newAttachement.File = bytearr;
        this.attachments.push(this.newAttachement);
        this.newAttachement = null;
        this.description = "";
        this.file = null;
        this.show = true;
      };
    }
  }
  deleteFile(element) {
    this.attachments.splice(this.r.Attachments.indexOf(element), 1);
    if (this.attachments.length === 0) {
      this.show = false;
    }
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this.response.Title = "Response " + this.count++;
    this.response.RequestID = this.r.ID;
    this.response.Subject = this.subject;
    this.response.Attachments = this.attachments;
    this.r.StatusID = this.statusId;
    this.requestDto = new RequestDto(this.r);

    if (
      this.r.StatusID ===
        this.statusList
          .filter((y) => y.Name === Strings.Resolved)
          .map((y) => y.ID)[0] &&
      (this.data.element.Status.ID ===
        this.statusList
          .filter((y) => y.Name === Strings.Submitted)
          .map((y) => y.ID)[0] ||
        this.data.element.Status.ID ===
          this.statusList
            .filter((y) => y.Name === Strings.InProgress)
            .map((y) => y.ID)[0])
    ) {
      this.response.action = Action.Resolved;
    }
    if (
      this.r.StatusID ===
        this.statusList
          .filter((y) => y.Name === Strings.InProgress)
          .map((y) => y.ID)[0] &&
      this.data.element.Status.ID ===
        this.statusList
          .filter((y) => y.Name === Strings.Submitted)
          .map((y) => y.ID)[0]
    ) {
      this.response.action = Action.InProgress;
    }
    if (
      this.r.StatusID ===
        this.statusList
          .filter((y) => y.Name === Strings.Rejected)
          .map((y) => y.ID)[0] &&
      (this.data.element.Status.ID ===
        this.statusList
          .filter((y) => y.Name === Strings.Submitted)
          .map((y) => y.ID)[0] ||
        this.data.element.Status.ID ===
          this.statusList
            .filter((y) => y.Name === Strings.InProgress)
            .map((y) => y.ID)[0])
    ) {
      this.response.action = Action.Reject;
    }
    if (
      this.r.StatusID ===
        this.statusList
          .filter((y) => y.Name === Strings.Open)
          .map((y) => y.ID)[0] &&
      (this.data.element.Status.ID ===
        this.statusList
          .filter((y) => y.Name === Strings.Resolved)
          .map((y) => y.ID)[0] ||
        this.data.element.Status.ID ===
          this.statusList
            .filter((y) => y.Name === Strings.Rejected)
            .map((y) => y.ID)[0])
    ) {
      this.response.action = Action.Open;
      this.requestDto.AgentID = null;
    }
    if (
      this.r.StatusID ===
        this.statusList
          .filter((y) => y.Name === Strings.Closed)
          .map((y) => y.ID)[0] &&
      (this.data.element.Status.ID ===
        this.statusList
          .filter((y) => y.Name === Strings.Submitted)
          .map((y) => y.ID)[0] ||
        this.data.element.Status.ID ===
          this.statusList
            .filter((y) => y.Name === Strings.InProgress)
            .map((y) => y.ID)[0] ||
        this.data.element.Status.ID ===
          this.statusList
            .filter((y) => y.Name === Strings.Resolved)
            .map((y) => y.ID)[0] ||
        this.data.element.Status.ID ===
          this.statusList
            .filter((y) => y.Name === Strings.Rejected)
            .map((y) => y.ID)[0])
    ) {
      this.response.action = Action.Close;
    }
    if (this.r.StatusID === this.data.element.Status.ID) {
      this.response.action = Action.None;
    }
    if (this.r.StatusID === undefined) {
      this.requestDto.StatusID = this.data.element.Status.ID;
    }
    this._requestService.Update(this.r.ID, this.requestDto).subscribe(
      () => {
        this._responseService.Add(this.response).subscribe(
          (res) => {
            this.response.Attachments.forEach((item) => {
              item.ResponseID = res.ID;
            });
            this._attachmentService.AddAll(this.attachments).subscribe(
              (x) => {
                this.dialogRef.close(1);
              },
              (err) => {
                console.log(err);
                this.dialogRef.close(0);
              }
            );
          },
          (err) => {
            console.log(err);
            this.dialogRef.close(0);
          }
        );
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }
}
