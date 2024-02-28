import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Faq } from "../../models/faq.model";
import { ProjectType } from "../../../Project/models/projectType.model";
import { FaqService } from "../../services/faq.service";
import { ProjectTypeService } from "../../../Project/services/projectType.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  d: Faq = new Faq();
  projects: ProjectType[] = [];
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _faqService: FaqService,
    private _projectType: ProjectTypeService
  ) {}

  ngOnInit() {
    this._faqService.GetById(this.data.element.ID).subscribe((res) => {
      this.d = res;
    });
    this._projectType.GetAll().subscribe((res) => {
      this.projects = res;
    });
  }

  submit() {
    this._faqService.Update(this.d.ID, this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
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
