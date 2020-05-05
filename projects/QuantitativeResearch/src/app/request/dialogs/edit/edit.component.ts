import { Component, OnInit, ViewChild, ElementRef, Inject } from "@angular/core";
import { FormGroup, FormBuilder } from '@angular/forms';
import { RequestType } from '../../../type-request/models/requestType.model';
import { EmergencyLevel } from '../../../emergency-level/models/emergencylevel.model';
import { Attachment } from '../../../attachment/models/attachment.model';
import { EmergencyLevelService } from '../../../emergency-level/services/emergency-level.service';
import { AttachmentService } from '../../../attachment/services/project.service';

import { RequestTypeService } from '../../../type-request/services/requestType.service';
import { RequestService } from '../../services/request.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Request } from '../../models/request.model';
import { empty } from 'rxjs';
import { RequestDto, Action } from '../../models/request-dto.model';
import * as Strings from '../../../_helpers/helpers';
import { ProjectType } from '../../../project/models/projectType.model';
import { ProjectService } from '../../../category/services/project.service';
import { ProjectTypeService } from '../../../project/services/projectType.service';
import { TicketTypeService } from '../../../ticket-type/services/ticketType.service';
import { TicketType } from '../../../ticket-type/models/ticketType.model';

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"]
})
export class EditComponent implements OnInit {

  r: Request = this.data.element;
  requestDto: RequestDto;



  selectedProjectTypes: ProjectType[] = [];
  ticketTypes: TicketType [] = [];

  uploadForm: FormGroup;

  file: File;
  show = false;
  formData = new FormData();
  requestID: number;
  ProjectName: string;
  ProjectTypeName: string;
  RechercheTypeName: string;
  description: string;
  IdList: number[] = [];

  @ViewChild('fileInput', null)
  fileInput: ElementRef;


  newAttachement: Attachment = null;
  emergencyLevels: EmergencyLevel[] = [];
  existedAttachments: Attachment[] = [];
  finalAttachments: Attachment[] = [];

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requestService: RequestService,
    private _attachmentService: AttachmentService,
    private formBuilder: FormBuilder,
    private _emergencyLevelService: EmergencyLevelService,
    private _ticketTypeService: TicketTypeService
  ) {}

  ngOnInit() {

    this.uploadForm = this.formBuilder.group({
      filename: '',
      userFile: null
    });
    this.LoadData();
    this._requestService.GetById(this.data.element.ID).subscribe(res => {
      this.r = res;
    });
    this.r.Attachments = [];
    if (this.r.RequestType.Name === Strings.Support) {
      this.ProjectName = this.r.Project.Name;
      this.ProjectTypeName = this.r.ProjectType.TypeName;
    }
    if (this.r.RequestType.Name === Strings.Recherche) {
        this.RechercheTypeName = this.data.element.QuantitativeResearchType.Label;
    }
  }

  LoadData() {
    this._emergencyLevelService.GetAll().subscribe(x => {
      this.emergencyLevels = x;
    });
    this._ticketTypeService.GetAll().subscribe( res => {
      this.ticketTypes = res;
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
      let bytearr = []
      reader.onloadend = (e) => {
        this.newAttachement.Descriptive = this.description;
        this.newAttachement.RequestID = this.r.ID;
        let arr = new Uint8Array(reader.result as ArrayBuffer);
        for (let index = 0; index < arr.length; index++) {
          bytearr.push(arr[index])
          
        }
        this.newAttachement.File = bytearr;
        this.r.Attachments.push(this.newAttachement);
        this.newAttachement = null;
        this.description = "";
        this.file = null;
        this.show = true;
      };
    }
  }
  deleteFile(element) {
   this.r.Attachments.splice(this.r.Attachments.indexOf(element), 1);
   if (this.r.Attachments.length === 0) {
    this.show = false;
   }
  }

  onNoClick() {
    this.dialogRef.close(0);
  }

  submit() {
    this.requestDto = new RequestDto(this.r);
    this.requestDto.action = Action.Modify;
    this.requestDto.Attachments = this.r.Attachments;
    this._requestService.Update(this.data.element.ID, this.requestDto).subscribe(
      res => {
        this.dialogRef.close(1);
      },
      err => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );

}
}
