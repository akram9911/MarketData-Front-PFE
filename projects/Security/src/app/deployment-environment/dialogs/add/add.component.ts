import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ServerValidation } from 'projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component';
import { ClaimProject } from '../../../claims/models/claim.model';
import { ClaimProjectService } from '../../../claims/services/claim.service';
import { DeploymentEnvironmentService } from '../../services/deployment-environment.service';
import { PlatformEnvironmentEndpointService } from '../../services/platform-environment-endpoint.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {

  addForm: FormGroup;
  errors;

  projects : ClaimProject[] = []

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private envService: DeploymentEnvironmentService,
    private platformService : PlatformEnvironmentEndpointService,
    private projectService : ClaimProjectService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Name: ["", [Validators.required, ServerValidation]],
      ShortName: [false, [Validators.required, ServerValidation]],
      Endpoints: this.fb.array([ this.createPlatformEndpoint() ]),
    });
  }

  createPlatformEndpoint(): any {
    return this.fb.group({
      UrlEndPoint: ["", [Validators.required, ServerValidation]],
      ProjectId: [, [Validators.required, ServerValidation]],
    });

  }

  submit() {
    if (this.addForm.valid) {
      this.bondConfigService
        .Add( this.addForm.value as BondconfigRicDto)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              message: "Config has been successfully added !",
              status: DialogResponseStatus.Success,
            } as DialogResponse);
          },
          (err) => {
            this.errors = err;
          },
          () => {}
        );
    }
  }

  onNoClick() {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    } as DialogResponse);
  }


}
