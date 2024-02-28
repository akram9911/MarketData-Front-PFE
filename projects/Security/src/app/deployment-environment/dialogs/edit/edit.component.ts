import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { forkJoin, Observable } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ClaimProject } from "../../../claims/models/claim.model";
import { ClaimProjectService } from "../../../claims/services/claim.service";
import { DeploymentEnvironment } from "../../models/deployment-environment.model";
import { DeploymentEnvironmentService } from "../../services/deployment-environment.service";
import { PlatformEnvironmentEndpointService } from "../../services/platform-environment-endpoint.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  config: DeploymentEnvironment;
  errors;

  projects: ClaimProject[] = [];

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private envService: DeploymentEnvironmentService,
    private platformService: PlatformEnvironmentEndpointService,
    private projectService: ClaimProjectService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.fillLists();
    this.initForm();
    this.fillForm();
  }

  fillLists(): void {
    this.projectService.getAll().subscribe((res) => {
      this.projects = res;
    });
  }

  initForm(): void {
    this.editForm = this.fb.group({
      Name: ["", [Validators.required, ServerValidation]],
      ShortName: ["", [Validators.required, ServerValidation]],
      Endpoints: this.fb.array([]),
    });
  }

  fillForm(): void {
    this.envService.GetById(this.data.Id).subscribe((res) => {
      this.config = res;

      this.editForm.patchValue({
        Name: this.config.Name,
        ShortName: this.config.ShortName,
      });

      this.config.PlatformEnvironmentEndPoints.map((x) => {
        (this.editForm.get("Endpoints") as UntypedFormArray).push(
          this.fb.group({
            Id: [x.Id],
            UrlEndPoint: [x.UrlEndPoint.trim(), [Validators.required]],
            ProjectId: [x.ProjectId, [Validators.required, ServerValidation]],
          })
        );
      });
    });
  }

  get Endpoints() {
    return this.editForm.get("Endpoints") as UntypedFormArray;
  }

  createPlatformEndpoint(): any {
    return this.fb.group({
      Id: [null],
      UrlEndPoint: ["", [Validators.required]],
      ProjectId: [, [Validators.required, ServerValidation]],
    });
  }

  addPlatformEndpoint(): void {
    this.Endpoints.push(this.createPlatformEndpoint());
  }

  DeletePlatforlEndpoint(i) {
    if (this.Endpoints.controls[i].value.Id == null) {
      this.Endpoints.removeAt(i);
    } else {
      this.platformService
        .Delete(this.Endpoints.controls[i].value.Id)
        .subscribe((res) => {
          this.Endpoints.removeAt(i);
        });
    }
  }

  submit() {
    if (this.editForm.valid) {
      this.envService.Edit(this.config.Id, this.editForm.value).subscribe(
        (res) => {
          const obs: Observable<any>[] = [];
          this.editForm.value.Endpoints.forEach((element) => {
            if (element.Id == null) {
              obs.push(
                this.platformService.Add({
                  PlatformEnvironmentId: this.config.Id,
                  UrlEndPoint: element.UrlEndPoint,
                  ProjectId: element.ProjectId,
                })
              );
            } else {
              obs.push(
                this.platformService.Edit(element.Id, {
                  PlatformEnvironmentId: this.config.Id,
                  UrlEndPoint: element.UrlEndPoint,
                  ProjectId: element.ProjectId,
                })
              );
            }
          });

          forkJoin(obs).subscribe((res) => {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
            } as DialogResponse);
          });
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
