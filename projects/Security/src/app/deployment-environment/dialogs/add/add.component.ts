import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "src/app/business-modules/referential-data/components/corporate-action/dialogs/add/add.component";
import { forkJoin, Observable } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ClaimProject } from "../../../claims/models/claim.model";
import { ClaimProjectService } from "../../../claims/services/claim.service";
import { DeploymentEnvironmentService } from "../../services/deployment-environment.service";
import { PlatformEnvironmentEndpointService } from "../../services/platform-environment-endpoint.service";

const URLREGEX = "(http?://)?([\\da-z.-]+)\\.([a-z.]{2,6})[/\\w .-]*/?";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;

  projects: ClaimProject[] = [];

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private envService: DeploymentEnvironmentService,
    private platformService: PlatformEnvironmentEndpointService,
    private projectService: ClaimProjectService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.fillLists();
    this.initForm();
  }

  fillLists(): void {
    this.projectService.getAll().subscribe((res) => {
      this.projects = res;
    });
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Name: ["", [Validators.required, ServerValidation]],
      ShortName: ["", [Validators.required, ServerValidation]],
      Endpoints: this.fb.array([this.createPlatformEndpoint()]),
    });
  }

  createPlatformEndpoint(): any {
    return this.fb.group({
      UrlEndPoint: ["", [Validators.required]],
      ProjectId: [, [Validators.required, ServerValidation]],
    });
  }

  addPlatformEndpoint(): void {
    (this.addForm.get("Endpoints") as FormArray).push(
      this.createPlatformEndpoint()
    );
  }
  DeletePlatforlEndpoint(i) {
    (this.addForm.get("Endpoints") as FormArray).removeAt(i);
  }

  submit() {
    if (this.addForm.valid) {
      this.envService.Add(this.addForm.value).subscribe(
        (res) => {
          const obs: Observable<any>[] = [];
          this.addForm.value.Endpoints.forEach((element) => {
            obs.push(
              this.platformService.Add({
                PlatformEnvironmentId: res.Id,
                UrlEndPoint: element.UrlEndPoint,
                ProjectId: element.ProjectId,
              })
            );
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
