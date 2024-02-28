import { Component, OnInit, Inject } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { JobPeriodMap } from "src/app/business-modules/pricing-data/job-monitor/models/pricing-data-reschedule-query.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { CurveConfigJobService } from "../../services/curve-config-job.service";

@Component({
  selector: "app-reschedule",
  templateUrl: "./reschedule.component.html",
  styleUrls: ["./reschedule.component.scss"],
})
export class RescheduleComponent implements OnInit {
  _rescheduleForm: UntypedFormGroup;
  jobPeriods = JobPeriodMap;
  errors: any;
  constructor(
    public dialogRef: MatDialogRef<RescheduleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobService: CurveConfigJobService,
    private _fb: UntypedFormBuilder
  ) {}

  ngOnInit() {
    this._rescheduleForm = this._fb.group({
      jobName: [
        { value: this.data.element.EndUserFriendlyName, disabled: true },
      ],
      ExecutionDateTime: [new Date(), [ServerValidation]],
      jobPeriod: ["", [ServerValidation]],
      periodValue: ["", [ServerValidation]],
    });
  }

  submit() {
    const value = { ...this._rescheduleForm.value };
    value.jobName = this.data.element.EndUserFriendlyName;
    this._jobService.ReSchedule(value).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.errors = err;
        if (this.errors.Message == null) {
          this.matchErrorsWithFormControls();
        }
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      this._rescheduleForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
  }
}
