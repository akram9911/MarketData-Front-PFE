import { Component, OnInit, Inject, ElementRef, ViewChild } from "@angular/core";
import { Request } from "../../models/request.model";
import { RequestService } from "../../services/request.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { RequestTypeService } from '../../../type-request/services/requestType.service';
import { RequestType } from '../../../type-request/models/requestType.model';

import { read } from 'fs';
import { FormGroup, FormBuilder } from '@angular/forms';
import { AttachmentService } from '../../../attachment/services/project.service';
import { EmergencyLevelService } from '../../../emergency-level/services/emergency-level.service';
import { EmergencyLevel } from '../../../emergency-level/models/emergencylevel.model';
import { Attachment } from '../../../attachment/models/attachment.model';
import { RequestDto, Action } from '../../models/request-dto.model';
import { StatusService } from '../../../status/services/status.service';
import { Status } from '../../../status/models/status.model';
import * as Strings from '../../../_helpers/helpers';
import { Project } from '../../../category/models/project.model';
import { ProjectType } from '../../../project/models/projectType.model';
import { ProjectService } from '../../../category/services/project.service';
import { ProjectTypeService } from '../../../project/services/projectType.service';
import { QuantitativeResearchType } from '../../../quantitativeResearch-type/models/quantitativeResearchType.model';
import { QuantitativeResearchTypeService } from '../../../quantitativeResearch-type/services/quantitativeResearchType.service';
import { TicketTypeService } from '../../../ticket-type/services/ticketType.service';
import { TicketType } from '../../../ticket-type/models/ticketType.model';

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"]
})
export class AddComponent implements OnInit {
  // the new model to be added
  r: Request = null;
  request: RequestDto;
 
  status: Status[] = [];
  ticketTypes: TicketType[] = [];
  typeRequests: RequestType[] = [];
  projects: Project[] = [];
  typeProjects: ProjectType[] = [];
  typeResearchs: QuantitativeResearchType[] = [];
  emergencyLevels: EmergencyLevel[] = [];
  typeRequest = new  RequestType();

  selectedProjectTypes: ProjectType[] = [];

  uploadForm: FormGroup;

  file: File;
  show = false;
  formData = new FormData();
  requestID: number;

  @ViewChild('fileInput', null)
  fileInput: ElementRef;


  newAttachement: Attachment = null;
  description = "";


  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requestService: RequestService,
    private _typeRequestService: RequestTypeService,
    private _projectService: ProjectService,
    private _typeProjectService: ProjectTypeService,
    private _typeResearchService: QuantitativeResearchTypeService,
    private _attachmentService: AttachmentService,
    private formBuilder: FormBuilder,
    private _emergencyLevelService: EmergencyLevelService,
    private _statusService: StatusService,
    private _ticketTypeService: TicketTypeService
    ) {}
  
    ngOnInit() {
      
      this.fillAllItemsLists();
      this.r = new Request();
      this.uploadForm = this.formBuilder.group({
        filename: '',
        userFile: null
      });
    }

    fillAllItemsLists() {

      this._typeRequestService.GetAll().subscribe(res => { 
        this.typeRequests = res;
      });

      this._projectService.GetAll().subscribe(res => { 
        this.projects = res;
      });

      this._typeProjectService.GetAll().subscribe(res => { 
        this.typeProjects = res;
      });

      this._typeResearchService.GetAll().subscribe(res => { 
        this.typeResearchs = res;
      });

      this._emergencyLevelService.GetAll().subscribe(res => { 
        this.emergencyLevels = res;
      });

      this._statusService.GetAll().subscribe( res => {
        this.status = res;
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
          this.newAttachement.File = bytearr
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
   

    changeProject() { 
      this.selectedProjectTypes = this.typeProjects.map(p => {
        if (p.ProjectID === this.r.ProjectID) {
          return p;
        }
      }).filter(x => x != null);
    }

    getInnerText(innerText) {
      console.log(innerText);
    }

    onNoClick() {
      this.dialogRef.close();
    }
  
    submit() {
      this.request = new RequestDto(this.r);
      this.request.StatusID = this.status.filter( x => x.Name = Strings.Open).map(y => y.ID)[0];
      this.request.action = Action.Open;
      this.request.Attachments = this.r.Attachments;
      this._requestService.Add(this.request).subscribe(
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
