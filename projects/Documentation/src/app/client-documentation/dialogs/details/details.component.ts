import {
  Component,
  OnInit,
  Inject,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from "@angular/core";
import { DocumentService } from "../../services/document.service";
import { Document } from "../../models/document.model";
import { MathContent } from "src/app/modules/math-jax/models/math-content.model";
import { EditComponent } from "../edit/edit.component";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { DocumentContent } from "../../models/document-content.model";
import { Version } from "../../../documentation-version/models/version.model";
import { version } from "punycode";
import { Tag } from "../../../documentation-tags/models/tag.model";
import { environment } from "src/environments/environment";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { DocumentContentDto } from "../../models/document-content-dto.model";
import { Attachment } from "../../models/attachment.model";
import { saveAs as importedSaveAs } from "file-saver";
import { AttachmentService } from "../../services/attachment.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { ActivatedRoute, Router } from "@angular/router";
import { DeleteComponent } from "../delete/delete.component";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
export interface MathContents {
  latex?: string;
  mathmls?: string[];
  versions?: string[];
}
declare let tinymce: any;
@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  // Selected Document to view
  document: Document;
  documentContent: DocumentContent[];
  documentContentByVersion: DocumentContent;
  documentContentList: DocumentContent[];
  versiontList: Version[];
  isDraft: boolean;
  isDraftedDocument: boolean;
  tags: Tag[];
  tinyConfig = null;
  detailstForm: UntypedFormGroup;
  currentAttachments: Attachment[];
  // The WYSIWYG content to be displayed with mathjax
  selectedContent: MathContent;
  selectedContents: MathContents;

  @Output() emitterVersionId: EventEmitter<any> = new EventEmitter();
  documentTitle: string;
  currentContent: string;
  currentVersion: string;
  editorLoading = true;
  isAdmin: SecurityClaim;
  sub: any;
  id: number;

  constructor(
    // public dialogRef: MatDialogRef<DetailsComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any,
    private documentService: DocumentService,
    private attachmentService: AttachmentService,
    private _dialogService: MatDialog,
    private fb: UntypedFormBuilder,
    private _snackBar: MatSnackBar,
    private _authService: AuthenticationService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.sub = this.route.params.subscribe((params) => {
      this.id = +params.id;
    });
    this.getItem(this.id);
    this.getByDocumentId(this.id);
    this.initForm();
    this.initTinyEditor();
  }

  initTinyEditor(): void {
    this.tinyConfig = {
      external_plugins: {
        tiny_mce_wiris: environment.WIRIS_PLUGIN_PATH,
      },
      height: 800,
      menubar: false,
      readonly: true,
      plugins: ["export", "fullscreen", "quickbars"],
      toolbar: "export | fullscreen",
      file_picker_types: "file image media",
      automatic_uploads: true,

      file_picker_callback: (cb, value, meta) => {
        const input = document.createElement("input");
        input.setAttribute("type", "file");
        input.setAttribute("accept", "image/*");

        input.onchange = () => {
          const file = input.files[0];

          const reader = new FileReader();
          reader.onload = () => {
            const id = "blobid" + new Date().getTime();
            const blobCache = tinymce.activeEditor.editorUpload.blobCache;
            const result = reader.result as string;
            const base64 = result.split(",")[1];
            const blobInfo = blobCache.create(id, file, base64);
            blobCache.add(blobInfo);

            cb(blobInfo.blobUri(), { title: file.name });
          };
          reader.readAsDataURL(file);
        };

        input.click();
      },
    };
  }

  initForm(): void {
    this.isAdmin = this._authService.currentUserValue.claims.filter(
      (c) =>
        c.ClaimProject.Name == "platformdocs" &&
        c.ClaimOperation.Name === "update"
    )[0];
    this.detailstForm = this.fb.group({
      content: [""],
      selectedContent: ["", [Validators.required]],
      attachment: ["", [Validators.required]],
    });
  }

  getItem(id: number): void {
    this.documentService.GetById(id).subscribe(
      (res) => {
        this.document = res;
        this.documentTitle = res.DocumentContents.filter(
          (t) => t.DocumentID === id
        )[0]?.Title;
        this.currentContent = res.DocumentContents.filter(
          (t) => t.IsActiveContent === true
        )[0]?.Content;

        this.detailstForm.patchValue({
          content: res.DocumentContents.filter(
            (t) => t.IsActiveContent === true
          )[0]?.Content,
        });
      },
      (err) => {
        // console.log(err);
      }
    );
  }

  getByDocumentId(id: number) {
    this.documentService.GetByDocumentId(id).subscribe(
      (result) => {
        this.documentContent = result;
        this.tags = result.filter(
          (t) => t.DocumentID == id && t.IsActiveContent == true
        )[0]?.Tags;
        this.currentVersion = result.filter(
          (t) => t.DocumentID == id && t.IsActiveContent == true
        )[0]?.Version.Name;
        this.currentAttachments = result.filter(
          (t) => t.DocumentID == id && t.IsActiveContent == true
        )[0]?.Attachments;
        this.versiontList = result.map((o) => o.Version);
        this.selectedContents = {
          mathmls: result.map((o) => o.Content),
        };
      },
      (err) => {
        // console.log(err);
      }
    );
  }

  getBy(documentId: number, versionId: number) {
    this.documentService.GetBy(documentId, versionId).subscribe(
      (result) => {
        this.documentContentByVersion = result;
        this.detailstForm.patchValue({
          selectedContent: result.Content,
        });
      },
      (err) => {
        // console.log(err);
      }
    );
  }

  restoreVersion(documentContentId: number, selectedContent: DocumentContent) {
    this.getByDocumentId(selectedContent.DocumentID);
    const thisContent = this.documentContent.filter(
      (p) => p.IsActiveContent === true
    )[0];
    if (thisContent) { thisContent.IsActiveContent = false; }
    selectedContent.IsActiveContent = true;

    if (thisContent.VersionID != selectedContent.VersionID) {
      this.documentService.UpdateContent(thisContent.Id, thisContent).subscribe(
        (res) => {
          this.documentService
            .UpdateContent(documentContentId, selectedContent)
            .subscribe(
              (result) => {
                this.documentContentByVersion = null;
                this.showNotification("succeeds");
                this.ngOnInit();
              },
              (err) => {
                // console.log(err);
              }
            );
        },
        (err) => {
          // console.log("err", err);
          this.showNotification("Error");
          this.ngOnInit();
        }
      );
    } else {
      this.showNotification("You trying to restore current version");
    }
  }

  downloandAttachment(data) {
    const attachment = data.Name;
    const docFile = attachment.slice(0, -4);
    this.attachmentService.GetAttachments(data.Id).subscribe(
      (res) => {
        importedSaveAs(res, docFile);
      },
      (err) => {
        this.showNotification(err.statusText);
      }
    );
  }

  /**
   * Dialog Default Callback
   */
  DIALOG_CALLBACK = (res: DialogResponse) => {
    this.showNotification(res.message);
  }

  Dialog(data: any, dialog, result_callback, width = "40%", height = null) {
    const dialogRef = this._dialogService.open(dialog, {
      data,
      width,
      height,
      autoFocus: false,
      maxHeight: "90vh",
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe(result_callback || this.DIALOG_CALLBACK);
  }

  Edit() {
    // console.log("clicked");
    this.router.navigate(["documentation/editDocument/" + this.id]);
  }

  Delete() {
    this.Dialog(
      { title: "Delete Document" },
      DeleteComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.router.navigate(["documentation/docs"]);
        }
      }
    );
  }

  onNoClick() {
    // this.dialogRef.close();
  }

  showNotification(message) {
    this._snackBar.open(message, "Ok", {
      duration: 3000,
    });
  }
}
