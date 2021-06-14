import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from "@angular/forms";
import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { CategoryService } from "../../../documentation-categories/services/category.service";
import { Category } from "../../../documentation-categories/models/category.model";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { TagService } from "../../../documentation-tags/service/tag.service";
import { Tag } from "../../../documentation-tags/models/tag.model";
import { Observable, of, forkJoin, Subject } from "rxjs";
import { startWith, map, takeUntil } from "rxjs/operators";
import {
  DocumentService,
  GroupedDocument,
} from "../../services/document.service";
import { DocumentDto } from "../../models/document-dto.model";
import {
  DialogResponseStatus,
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import { Document } from "../../models/document.model";
import { FlatTreeControl } from "@angular/cdk/tree";
import { AttachmentService } from "../../services/attachment.service";
import {
  MatAutocomplete,
  MatAutocompleteSelectedEvent,
} from "@angular/material/autocomplete";
import { MatChipInputEvent } from "@angular/material/chips";
import {
  MatTreeFlattener,
  MatTreeFlatDataSource,
} from "@angular/material/tree";
import { VersionService } from "../../../documentation-version/service/version.service";
import { Version } from "../../../documentation-version/models/version.model";
import { DocumentContentDto } from "../../models/document-content-dto.model";
import { DocumentContent } from "../../models/document-content.model";
import { AddComponent as CategoryAddComponent } from "../../../documentation-categories/dialogs/add/add.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { Resources } from "../../../helpers/resources";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";

declare let tinymce: any;

export interface DocumentNode {
  expandable: boolean;
  name: string;
  id: number;
  level: number;
}

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  tinyConfig = null;
  editorLoading: boolean = true;
  addForm: FormGroup;

  //tags props
  visible = true;
  selectable = true;
  removable = true;
  tagControl = new FormControl({}, [ServerValidation]);
  filteredTags: Observable<Tag[]>;
  tags: Tag[] = [];
  allTags: Tag[] = [];
  IsPagedComponent: boolean = true;

  @ViewChild("tagInput", { read: ElementRef })
  tagInput: ElementRef<HTMLInputElement>;
  @ViewChild("auto") matAutocomplete: MatAutocomplete;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  errors;
  categories: Category[] = [];
  versions: Version[] = [];
  contents: DocumentContent[] = [];
  documentsTree: GroupedDocument;
  documents: Document[] = [];
  isAdmin: SecurityClaim;

  _destroyed$ = new Subject();
  title = "Documentation Categories";
  initParentDocumentId: number;

  constructor(
    // public dialogRef: MatDialogRef<AddComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService,
    private _tagService: TagService,
    private _documentService: DocumentService,
    private _attachmentService: AttachmentService,
    private _versionService: VersionService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private _snackBar: MatSnackBar,
    private _authService: AuthenticationService,
    private router: Router
  ) {
    // super(dialog, _sss, _title, _snackBar);
  }

  private _transformer = (node: GroupedDocument, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.title,
      level: level,
      id: node.id,
    };
  };

  //Document Tree settings
  treeControl = new FlatTreeControl<DocumentNode>(
    (node) => node.level,
    (node) => node.expandable
  );
  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );
  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);
  hasChild = (_: number, node: DocumentNode) => node.expandable;

  ngOnInit() {
    this.initTinyEditor();
    this.initForm();
    this.fillLists();
  }

  initTinyEditor(): void {
    this.tinyConfig = {
      external_plugins: {
        tiny_mce_wiris: environment.WIRIS_PLUGIN_PATH,
      },
      height: 827,
      menubar: true,
      plugins: [
        "advlist autolink lists link image charmap print image code ",
        "preview anchor searchreplace visualblocks export",
        "fullscreen insertdatetime media powerpaste table paste",
        "fullscreen",
        "help wordcount",
      ],
      toolbar1: "export | fullscreen",
      powerpaste_allow_local_images: true,
      powerpaste_word_import: "prompt",
      powerpaste_html_import: "prompt",
      toolbar2:
        "undo redo | formatselect | bold italic | \
        forecolor backcolor | \
        tiny_mce_wiris_formulaEditor | \
        alignleft aligncenter alignright alignjustify | \
        bullist numlist outdent indent | image | help",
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
    this.addForm = this.fb.group({
      title: ["", [Validators.required, ServerValidation]],
      CategoryId: [null, [Validators.required, ServerValidation]],
      parentId: ["", [ServerValidation]],
      content: ["", [Validators.required]],
      documentContentId: [null, [Validators.required]],
      tags: [null, [ServerValidation]],
      isDraft: [true, [ServerValidation]],
      isActiveContent: [true, [ServerValidation]],
      version: [null, [Validators.required, ServerValidation]],
      order: [
        { value: "", disabled: true },
        [ServerValidation, Validators.required],
      ],
    });

    this.filteredTags = this.tagControl.valueChanges.pipe(
      startWith(null),
      map((value: string | null) =>
        value ? this._filter(value) : this.allTags.slice()
      )
    );

    this.addForm.controls["CategoryId"].valueChanges.subscribe((v) => {
      this.fillDocumentTree(v);
    });

    this.addForm.controls["parentId"].valueChanges.subscribe((v) => {
      const order = this._documentService.GetNewOrder(this.documents, v);
      this.addForm.patchValue({
        order,
      });
    });
  }

  private _filter(value: string): Tag[] {
    const filterValue = value.toLowerCase();
    return this.allTags.filter(
      (tag) => tag.Name.toLowerCase().indexOf(filterValue) === 0
    );
  }

  // Tags autocomplete event handlers
  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;
    // Add our fruit
    if ((value || "").trim()) {
      this.tags.push(new Tag(value.trim()));
    }
    // Reset the input value
    if (input) {
      input.value = "";
    }
    this.tagControl.setValue(null);
  }

  remove(tag: Tag): void {
    const index = this.tags.indexOf(
      this.tags.filter((x) => x.Name === tag.Name)[0]
    );
    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.tags.push(
      this.allTags.filter((x) => x.Name === event.option.viewValue)[0]
    );
    this.tagInput.nativeElement.value = null;
    this.tagControl.setValue(null);
  }

  fillLists(): void {
    this._categoryService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.categories = res;
        },
        (err) => {
          console.log("Error loading categories !");
        }
      );

    this._versionService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.versions = res;
        },
        (err) => {
          console.log("Error loading versions !");
        }
      );

    this._tagService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.allTags = res;
        },
        (err) => {
          console.log("Error loading tags !");
        }
      );
  }

  fillDocumentTree(categoryId: number): void {
    this._documentService
      .Search(new DocumentDto({ CategoryId: categoryId }))
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.documents = res;
          this.initParentDocumentId = res.filter(
            (d) =>
              d.CategoryID == categoryId &&
              d.DocumentContents.find((c) => c.Title == d.Category.Name)
          )[0]?.Id;
          this.documentsTree = this._documentService.GetTree(res);
          this.dataSource.data = [this.documentsTree];
        },
        (err) => {
          console.log(err);
        }
      );
  }

  UpdateDocumentParent(): DocumentDto {
    return new DocumentDto({
      CategoryId: this.addForm.value.CategoryId,
      ParentId:
        this.addForm.value.parentId != null
          ? this.addForm.value.parentId
          : this.initParentDocumentId,
      IsDraft: this.addForm.value.isDraft,
    });
  }

  submit(): void {
    //Add new tags
    let tagobs: Observable<Tag>[] = [];
    this.tags.map((t) => {
      if (t.Id == null && !this.checkTagExists(t)) {
        //new tag written
        tagobs.push(this._tagService.Add(t));
      } else if (t.Id == null && this.checkTagExists(t)) {
        //new tag but already exists to eliminate duplicates
        tagobs.push(
          of(
            this.allTags.find(
              (x) => x.Name.toLowerCase() === t.Name.toLowerCase()
            )
          )
        );
      } else {
        // Selected tag from the autocomplete
        tagobs.push(of(t));
      }
    });
    /// Forcing the observable to fork even if there is no tags
    tagobs.push(of(null));
    forkJoin(tagobs)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (tags) => {
          // Create the document
          const tagIds = tags.filter((x) => x !== null).map((x) => x.Id);
          let existingVersion = this.versions.find(
            (v) => v.Name === this.addForm.value.version
          );
          if (existingVersion) {
            this._documentService
              .Add(this.getValueFromForm())
              .pipe(takeUntil(this._destroyed$))
              .subscribe(
                (resAdd) => {
                  this._documentService
                    .GetById(resAdd.ParentID)
                    .subscribe((resultAddDocument) => {
                      if (
                        resultAddDocument.IsDraft &&
                        !this.addForm.value.isDraft
                      ) {
                        resultAddDocument.IsDraft = false;
                        this._documentService
                          .Update(
                            resultAddDocument.Id,
                            this.updateDocumentParent(resultAddDocument)
                          )
                          .subscribe((resultUpdateDocumentParent) => {});
                      } else if (
                        !resultAddDocument.IsDraft &&
                        this.addForm.value.isDraft === true
                      ) {
                        resultAddDocument.IsDraft = true;
                        this._documentService
                          .Update(
                            resultAddDocument.Id,
                            this.updateDocumentParent(resultAddDocument)
                          )
                          .subscribe((resultUpdateDocumentParent) => {});
                      }
                    });
                  this._documentService
                    .AddContent(
                      this.getValueContentFromForm(
                        resAdd.Id,
                        tagIds,
                        existingVersion.Id
                      )
                    )
                    .pipe(takeUntil(this._destroyed$))
                    .subscribe(
                      (resultContent) => {
                        if (this.files.length > 0) {
                          this.files.map((x) => {
                            let formData = new FormData();
                            formData.append("File", x);
                            this._attachmentService
                              .Add(formData, resultContent.Id)
                              .pipe(takeUntil(this._destroyed$))
                              .subscribe(
                                (atts) => {
                                  this._snackBar.open(
                                    "Elément créé avec succès",
                                    " OK",
                                    { duration: 2000 }
                                  );
                                  this.router.navigate(["documentation/docs"]);
                                },
                                (err) => {
                                  this.errors = err;
                                  this.showNotification("Error");
                                }
                              );
                          });
                        }
                        this._snackBar.open("Elément créé avec succès", " OK", {
                          duration: 2000,
                        });
                        this.router.navigate(["documentation/docs"]);
                      },
                      (err) => {
                        this.errors = err;
                      }
                    );
                },
                (err) => {
                  this.errors = err;
                }
              );
          } else {
            this._versionService
              .Add({ Name: this.addForm.value.version })
              .pipe(takeUntil(this._destroyed$))
              .subscribe((resultVersion) => {
                this._documentService
                  .Add(this.getValueFromForm())
                  .pipe(takeUntil(this._destroyed$))
                  .subscribe(
                    (resAdd) => {
                      this._documentService
                        .GetById(resAdd.ParentID)
                        .subscribe((resultAddDocument) => {
                          if (
                            resultAddDocument.IsDraft &&
                            !this.addForm.value.isDraft
                          ) {
                            resultAddDocument.IsDraft = false;
                            this._documentService
                              .Update(
                                resultAddDocument.Id,
                                this.updateDocumentParent(resultAddDocument)
                              )
                              .subscribe((resultUpdateDocumentParent) => {});
                          } else if (
                            !resultAddDocument.IsDraft &&
                            this.addForm.value.isDraft === true
                          ) {
                            resultAddDocument.IsDraft = true;
                            this._documentService
                              .Update(
                                resultAddDocument.Id,
                                this.updateDocumentParent(resultAddDocument)
                              )
                              .subscribe((resultUpdateDocumentParent) => {});
                          }
                        });
                      this._documentService
                        .AddContent(
                          this.getValueContentFromForm(
                            resAdd.Id,
                            tagIds,
                            resultVersion.Id
                          )
                        )
                        .pipe(takeUntil(this._destroyed$))
                        .subscribe(
                          (resultContent) => {
                            if (this.files.length > 0) {
                              this.files.map((x) => {
                                let formData = new FormData();
                                formData.append("File", x);
                                this._attachmentService
                                  .Add(formData, resultContent.Id)
                                  .pipe(takeUntil(this._destroyed$))
                                  .subscribe(
                                    (atts) => {
                                      this._snackBar.open(
                                        "Elément créé avec succès",
                                        " OK",
                                        { duration: 2000 }
                                      );
                                      this.router.navigate([
                                        "documentation/docs",
                                      ]);
                                    },
                                    (err) => {
                                      this.errors = err;
                                      this.showNotification("Error");
                                    }
                                  );
                              });
                            }
                            this._snackBar.open(
                              "Elément créé avec succès",
                              " OK",
                              { duration: 2000 }
                            );
                            this.router.navigate(["documentation/docs"]);
                          },
                          (err) => {
                            this.errors = err;
                          }
                        );
                    },
                    (err) => {
                      this.errors = err;
                    }
                  );
              });
          }
        },
        (err) => {
          this.errors = { tags: err.Name };
          this.addForm.controls["tags"].setErrors({ ServerValidation: true });
        }
      );
  }

  private updateDocumentParent(resultAddDocument: Document) {
    return new DocumentDto({
      CategoryId: resultAddDocument.CategoryID,
      ParentId: resultAddDocument.ParentID,
      IsDraft: resultAddDocument.IsDraft,
    });
  }

  getValueFromForm(): DocumentDto {
    return new DocumentDto({
      CategoryId: this.addForm.value.CategoryId,
      ParentId:
        this.addForm.value.parentId &&
        this.addForm.value.parentId != null &&
        this.addForm.value.parentId != ""
          ? this.addForm.value.parentId
          : this.initParentDocumentId,
      IsDraft: this.addForm.value.isDraft,
    });
  }

  getValueContentFromForm(
    documentId: number,
    tagIds: number[],
    versionId: number
  ): DocumentContentDto {
    return new DocumentContentDto({
      DocumentId: documentId,
      VersionId: versionId,
      Title: this.addForm.value.title,
      Content: this.addForm.value.content,
      IsActiveContent: this.addForm.value.isActiveContent,
      Order: this.addForm.value.order,
      TagIds: tagIds,
    });
  }
  /**
   * Dialog Default Callback
   */
  DIALOG_CALLBACK = (res: DialogResponse) => {
    this.showNotification(res.message);
  };

  Dialog(data: any, dialog, result_callback, width = "40%", height = null) {
    const dialogRef = this.dialog.open(dialog, {
      data,
      width,
      height,
      autoFocus: false,
      maxHeight: "90vh",
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe(result_callback || this.DIALOG_CALLBACK);
  }
  addCategory() {
    this.Dialog(
      { title: this.title },
      CategoryAddComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.fillLists();
          this.fillDocumentTree(result.id);
        }
      }
    );
  }

  checkTagExists(tag: Tag): boolean {
    return this.allTags.filter(
      (x) => x.Name.toLowerCase() === tag.Name.toLowerCase()
    ).length > 0
      ? true
      : false;
  }

  files: any[] = [];

  /**
   * on file drop handler
   */
  onFileDropped($event) {
    this.prepareFilesList($event);
  }

  /**
   * handle file from browsing
   */
  fileBrowseHandler(files) {
    this.prepareFilesList(files);
  }

  /**
   * Delete file from files list
   * @param index (File index)
   */
  deleteFile(index: number) {
    this.files.splice(index, 1);
  }

  /**
   * Simulate the upload process
   */
  uploadFilesSimulator(index: number) {
    setTimeout(() => {
      if (index === this.files.length) {
        return;
      } else {
        const progressInterval = setInterval(() => {
          if (this.files[index].progress === 100) {
            clearInterval(progressInterval);
            this.uploadFilesSimulator(index + 1);
          } else {
            this.files[index].progress += 5;
          }
        }, 200);
      }
    }, 1000);
  }

  /**
   * Convert Files list to normal array list
   * @param files (Files List)
   */
  prepareFilesList(files: Array<any>) {
    if (files.length > 0) {
      for (const item of files) {
        let fileExtension = this.getFileExtension(item.name);
        item.progress = 0;
        let existingFile = this.files.filter((f) => f.name === item.name)[0];
        if (existingFile) {
          this._snackBar.open(Resources.resources.existingFile, " OK", {
            duration: 2000,
          });
        } else if (item.size > 5242880) {
          this._snackBar.open(Resources.resources.size, " OK", {
            duration: 2000,
          });
        } else if (
          fileExtension == fileExtensionEnum.XLSX ||
          fileExtension == fileExtensionEnum.DOC ||
          fileExtension == fileExtensionEnum.PDF ||
          fileExtension == fileExtensionEnum.JPEG ||
          fileExtension == fileExtensionEnum.PNG ||
          fileExtension == fileExtensionEnum.JPG ||
          fileExtension == fileExtensionEnum.DOCX
        ) {
          this.files.push(item);
        } else {
          this._snackBar.open(Resources.resources.errorType, " OK", {
            duration: 2000,
          });
        }
      }
      this.uploadFilesSimulator(0);
    }
  }

  getFileExtension(filename: string) {
    return /[.]/.exec(filename) ? /[^.]+$/.exec(filename)[0] : undefined;
  }

  /**
   * format bytes
   * @param bytes (File size in bytes)
   * @param decimals (Decimals point)
   */
  formatBytes(bytes, decimals) {
    if (bytes === 0) {
      return "0 Bytes";
    }
    const k = 1024;
    const dm = decimals <= 0 ? 0 : decimals || 2;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  }

  public ngOnDestroy(): void {
    this._destroyed$.next();
    this._destroyed$.complete();
  }

  onNoClick(): void {
    // this.dialogRef.close({
    //   status: DialogResponseStatus.Cancel,
    //   message: "Dialog Closed",
    // });
  }

  showNotification(message) {
    this._snackBar.open(message, "Ok", {
      duration: 3000,
    });
  }
}

export enum fileExtensionEnum {
  XLSX = "xlsx",
  DOC = "doc",
  DOCX = "docx",
  PDF = "pdf",
  JPG = "jpg",
  JPEG = "jpeg",
  PNG = "png",
}
