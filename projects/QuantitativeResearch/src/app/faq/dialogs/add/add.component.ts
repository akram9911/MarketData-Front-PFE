import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Faq } from "../../models/faq.model";
import { FaqService } from "../../services/faq.service";
import { ProjectTypeService } from "../../../Project/services/projectType.service";
import { ProjectType } from "../../../Project/models/projectType.model";
@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: Faq = new Faq();
  files: any;
  projects: ProjectType[] = [];
  dataModel: any;
  tinymce;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _faqService: FaqService,
    private _projectType: ProjectTypeService
  ) {}

  ngOnInit() {
    this._projectType.GetAll().subscribe((res) => {
      this.projects = res;
    });
    this.tinymce.init({
      plugins: [
        "advlist autolink lists link image charmap print preview hr anchor pagebreak",
        "searchreplace wordcount visualblocks visualchars code fullscreen",
        "insertdatetime media nonbreaking save table contextmenu directionality",
        "emoticons template paste textcolor colorpicker textpattern",
      ],
      toolbar:
        "formatselect | bold italic strikethrough forecolor backcolor | link | alignleft aligncenter alignright alignjustify  | numlist bullist outdent indent  | removeformat",
      image_advtab: true,
      file_picker_callback(cb, value, meta) {
        const input = document.createElement("input");
        input.setAttribute("type", "file");
        input.setAttribute("accept", "image/*");

        // Note: In modern browsers input[type="file"] is functional without
        // even adding it to the DOM, but that might not be the case in some older
        // or quirky browsers like IE, so you might want to add it to the DOM
        // just in case, and visually hide it. And do not forget do remove it
        // once you do not need it anymore.
        const tmce = this.tinymce;
        input.onchange = function() {
          const file = input.files[0];
          const reader = new FileReader();
          reader.onload = function() {
            // Note: Now we need to register the blob in TinyMCEs image blob
            // registry. In the next release this part hopefully won't be
            // necessary, as we are looking to handle it internally.
            const id = "blobid" + new Date().getTime();
            const blobCache = tmce.activeEditor.editorUpload.blobCache;
            const base64 = (reader.result as string).split(",")[1];
            const blobInfo = blobCache.create(id, file, base64);
            blobCache.add(blobInfo);

            // call the callback and populate the Title field with the file name
            cb(blobInfo.blobUri(), { title: file.name });
          };
          reader.readAsDataURL(file);
        };

        input.click();
      },
    });
  }

  submit() {
    this.d.Content = this.dataModel;
    this._faqService.Add(this.d).subscribe(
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
