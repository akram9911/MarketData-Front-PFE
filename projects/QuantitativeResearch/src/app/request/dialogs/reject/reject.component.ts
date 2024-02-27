import {
  Component,
  OnInit,
  Inject,
  ViewChild,
  ElementRef,
} from "@angular/core";
import { ResponseService } from "../../../response/services/response.service";
import { Response, Action } from "../../../response/models/response.model";
import { Request } from "../../models/request.model";
import { UntypedFormGroup } from "@angular/forms";
import { Attachment } from "../../../attachment/models/attachment.model";
import { AttachmentService } from "../../../attachment/services/project.service";
import { RequestStatus } from "src/app/core/models/enums/request-status.enum";
import { RequestService } from "../../services/request.service";
import { RequestDto } from "../../models/request-dto.model";
import { StatusService } from "../../../status/services/status.service";
import { Status } from "../../../status/models/status.model";
import * as Strings from "../../../_helpers/helpers";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-reject",
  templateUrl: "./reject.component.html",
  styleUrls: ["./reject.component.scss"],
})
export class RejectComponent implements OnInit {
  response: Response;
  description: string;
  r: Request;
  count = 0;

  constructor(
    public dialogRef: MatDialogRef<RejectComponent>,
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
  status: Status[] = [];

  @ViewChild("fileInput", {})
  fileInput: ElementRef;

  newAttachement: Attachment = null;
  attachments: Attachment[] = [];

  ngOnInit() {
    this.response = new Response();
    this.r = new Request();
    this.r = this.data.element;
    this._statusService.GetAll().subscribe((res) => {
      this.status = res;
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
    this.r.Attachments.splice(this.r.Attachments.indexOf(element), 1);
    if (this.response.Attachments.length === 0) {
      this.show = false;
    }
  }

  submit() {
    this.response.Title = "Response " + this.count++;
    this.response.RequestID = this.r.ID;
    this.response.Subject = this.subject;
    this.response.action = Action.Reject;
    this.response.Attachments = this.attachments;
    this.r.StatusID = this.status
      .filter((y) => y.Name === Strings.Rejected)
      .map((y) => y.ID)[0];

    this._requestService.Update(this.r.ID, new RequestDto(this.r)).subscribe(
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

  onNoClick() {
    this.dialogRef.close();
  }
}
