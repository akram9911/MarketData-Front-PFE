import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  OnDestroy,
  Inject,
} from "@angular/core";
import { environment } from "src/environments/environment";
import {
  UntypedFormGroup,
  UntypedFormBuilder,
  Validators,
  UntypedFormControl,
} from "@angular/forms";
import { Validation } from "projects/Deals/src/app/common/validation.model";
import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { CategoryService } from "../../../documentation-categories/services/category.service";
import { Category } from "../../../documentation-categories/models/category.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { TagService } from "../../../documentation-tags/service/tag.service";
import { Tag } from "../../../documentation-tags/models/tag.model";
import { Attachment } from "../../../client-documentation/models/attachment.model";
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
import { DocumentNode } from "../add/add.component";
import { VersionService } from "../../../documentation-version/service/version.service";
import { Version } from "../../../documentation-version/models/version.model";
import { DocumentContent } from "../../models/document-content.model";
import { DocumentContentDto } from "../../models/document-content-dto.model";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent as CategoryAddComponent } from "../../../documentation-categories/dialogs/add/add.component";
import { AddComponent as VersionAddComponent } from "../../../documentation-version/dialogs/add/add.component";
import { DeleteAttachmentComponent } from "../../../client-documentation/dialogs/delete-attachment/delete-attachment.component";
import { saveAs as importedSaveAs } from "file-saver";
import { AttachmentService } from "../../services/attachment.service";
import { Resources } from "../../../helpers/resources";
import { ActivatedRoute, Router } from "@angular/router";
import {
  MatLegacyAutocomplete as MatAutocomplete,
  MatLegacyAutocompleteSelectedEvent as MatAutocompleteSelectedEvent,
} from "@angular/material/legacy-autocomplete";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
} from "@angular/material/tree";
import { MatLegacyChipInputEvent as MatChipInputEvent } from "@angular/material/legacy-chips";

declare let tinymce: any;

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  tinyConfig = null;
  editorLoading = true;
  editForm: UntypedFormGroup;

  // tags props
  visible = true;
  selectable = true;
  removable = true;
  tagControl = new UntypedFormControl({}, [ServerValidation]);
  filteredTags: Observable<Tag[]>;
  tags: Tag[] = [];
  allTags: Tag[] = [];
  allAttachments: Attachment[] = [];

  @ViewChild("tagInput", { read: ElementRef })
  tagInput: ElementRef<HTMLInputElement>;
  @ViewChild("auto") matAutocomplete: MatAutocomplete;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];

  errors;
  categories: Category[] = [];
  versions: Version[] = [];
  documentsTree: GroupedDocument;
  selectedDocument: Document;
  files: any[] = [];
  _destroyed$ = new Subject();
  documentContent: DocumentContent[];
  existingDocumentContentByVersion: DocumentContentDto;
  title = "Documentation Categories";
  titleVersion = "Documentation Versions";
  titleAttachment = "Documentation Attachments";
  initParentDocumentId: number;
  sub: any;
  id: number;

  constructor(
    // public dialogRef: MatDialogRef<EditComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService,
    private _tagService: TagService,
    private _documentService: DocumentService,
    private fb: UntypedFormBuilder,
    private _versionService: VersionService,
    private _snackBar: MatSnackBar,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private attachmentService: AttachmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.sub = this.route.params.subscribe((params) => {
      this.id = +params.id;
    });
    // super(dialog, _sss, _title, _snackBar);
  }

  private _transformer = (node: GroupedDocument, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.title,
      level,
      id: node.id,
    };
  }

  // Document Tree settings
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
    this.patchForm(this.id);
  }

  initTinyEditor(): void {
    this.tinyConfig = {
      external_plugins: {
        tiny_mce_wiris: environment.WIRIS_PLUGIN_PATH,
      },
      height: 800,
      menubar: true,
      plugins: [
        "advlist autolink lists link image charmap print image code ",
        "preview anchor searchreplace visualblocks",
        "fullscreen insertdatetime media table paste",
        "export",
        "fullscreen",
        "help wordcount",
      ],
      powerpaste_allow_local_images: true,
      powerpaste_word_import: "prompt",
      powerpaste_html_import: "prompt",
      toolbar1: "export | fullscreen",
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
    this.editForm = this.fb.group({
      title: ["", [Validators.required, ServerValidation]],
      CategoryId: [null, [Validators.required, ServerValidation]],
      parentId: ["", [ServerValidation]],
      content: ["", [Validators.required]],
      documentContentId: [null, [Validators.required]],
      tags: [null, [ServerValidation]],
      isDraft: [true, [ServerValidation]],
      isActiveContent: [true, [ServerValidation]],
      VersionId: [null, [Validators.required, ServerValidation]],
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

    this.editForm.controls.CategoryId.valueChanges.subscribe((v) => {
      // console.log(v);
      this.fillDocumentTree(v);
    });
  }

  patchForm(documentId: number): void {
    this._documentService.GetById(documentId).subscribe(
      (res) => {
        this.selectedDocument = res;
        this.editForm.patchValue({
          title: this.selectedDocument.DocumentContents.find(
            (p) => p.DocumentID === documentId && p.IsActiveContent
          ).Title,
          CategoryId: res.CategoryID,
          isDraft: res.IsDraft,
          parentId: res.ParentID,
          VersionId: this.selectedDocument.DocumentContents.find(
            (p) => p.DocumentID === documentId && p.IsActiveContent
          ).VersionID,
          content: this.selectedDocument.DocumentContents.find(
            (p) => p.DocumentID === documentId && p.IsActiveContent
          ).Content,
        });
        this._documentService
          .GetBy(
            documentId,
            this.selectedDocument.DocumentContents.find(
              (p) => p.DocumentID === documentId && p.IsActiveContent
            ).VersionID
          )
          .subscribe((result) => {
            this.allAttachments = result.Attachments;
          });
      },
      (err) => {
        // console.log(err);
      }
    );

    this._documentService.GetByDocumentId(documentId).subscribe(
      (resultContent) => {
        this.tags = resultContent.find((t) => t.DocumentID === documentId).Tags;
      },
      (err) => {
        // console.log(err);
      }
    );
  }

  private _filter(value: string): Tag[] {
    const filterValue = value.toLowerCase();
    return this.allTags.filter(
      (tag) => tag.Name.toLowerCase().indexOf(filterValue) === 0
    );
  }

  // Tags autocomplete event handlers
  add(event: MatChipInputEvent): void {
    const input = event.chipInput.inputElement;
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
          // console.log("Error loading categories !");
        }
      );

    this._documentService.GetByDocumentId(this.id).subscribe(
      (result) => {
        this.documentContent = result;
      },
      (err) => {
        console.log(err);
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
          this.documentsTree = this._documentService.GetTree(res);
          this.dataSource.data = [this.documentsTree];
          this.initParentDocumentId = res.filter(
            (d) =>
              d.CategoryID == categoryId &&
              d.DocumentContents.find((c) => c.Title == d.Category.Name)
          )[0]?.Id;
        },
        (err) => {
          console.log(err);
        }
      );
  }

  submit(): void {
    // Add new tags
    const tagobs: Observable<Tag>[] = [];
    this.tags.map((t) => {
      if (t.Id == null && !this.checkTagExists(t)) {
        // new tag written
        tagobs.push(this._tagService.Add(t));
      } else if (t.Id == null && this.checkTagExists(t)) {
        // new tag but already exists to eliminate duplicates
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
          // Create the documentContent
          const tagIds = tags.filter((x) => x !== null).map((x) => x.Id);
          const currentContent = this.documentContent.filter(
            (p) => p.IsActiveContent === true
          )[0];
          this.existingDocumentContentByVersion = this.documentContent.find(
            (v) =>
              v.DocumentID === this.selectedDocument.Id &&
              v.VersionID === this.editForm.value.VersionId
          );
          currentContent.IsActiveContent = false;

          if (this.existingDocumentContentByVersion) {
            this.existingDocumentContentByVersion.Content =
              this.editForm.value.content;
            this.existingDocumentContentByVersion.IsActiveContent = false;
            this.existingDocumentContentByVersion.Order =
              this.editForm.value.order;
            this.existingDocumentContentByVersion.Title =
              this.editForm.value.title;
            this.existingDocumentContentByVersion.TagIds = tagIds;

            if (
              this.existingDocumentContentByVersion.Title ===
                this.editForm.value.title &&
              this.existingDocumentContentByVersion.Content ===
                this.editForm.value.content &&
              this.files.length == 0
            ) {
              this.existingDocumentContentByVersion.IsActiveContent = true;
            }

            this._documentService
              .UpdateContent(
                this.existingDocumentContentByVersion.Id,
                this.existingDocumentContentByVersion
              )
              .pipe(takeUntil(this._destroyed$))
              .subscribe(
                (result) => {
                  this._documentService
                    .UpdateContent(currentContent.Id, currentContent)
                    .subscribe(
                      (resUpdateContent) => {
                        if (this.selectedDocument.ParentID !== null) {
                          this._documentService
                            .Update(
                              this.selectedDocument.Id,
                              this.getValueFromForm()
                            )
                            .pipe(takeUntil(this._destroyed$))
                            .subscribe(
                              (resUpdate) => {
                                this._documentService
                                  .GetById(resUpdate.ParentID)
                                  .subscribe((resultAddDocument) => {});

                                this.existingDocumentContentByVersion.IsActiveContent =
                                  true;
                                this._documentService
                                  .UpdateContent(
                                    this.existingDocumentContentByVersion.Id,
                                    this.existingDocumentContentByVersion
                                  )
                                  .subscribe(
                                    (resultContent) => {
                                      if (this.files.length > 0) {
                                        this.files.map((x) => {
                                          const formData = new FormData();
                                          formData.append("File", x);
                                          this.attachmentService
                                            .Add(formData, resultContent.Id)
                                            .pipe(takeUntil(this._destroyed$))
                                            .subscribe(
                                              (atts) => {
                                                this.showNotification(
                                                  Resources.resources
                                                    .successUpdated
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
                                      } else {
                                        this.showNotification(
                                          Resources.resources
                                            .successUpdatedWhitoutFile
                                        );
                                        this.router.navigate([
                                          "documentation/docs",
                                        ]);
                                      }
                                    },
                                    (err) => {
                                      this.errors = err;
                                      this.onNoClick();
                                      this.showNotification("Error");
                                    }
                                  );
                              },
                              (err) => {
                                this.errors = err;
                                this.showNotification(
                                  Resources.resources.errorWhenUpdatingDocument
                                );
                              }
                            );
                        }
                        this.showNotification(
                          Resources.resources.successUpdatedWhitoutFile
                        );
                        this.router.navigate(["documentation/docs"]);
                      },
                      (err) => {
                        console.log(err);
                        this.onNoClick();
                        this.showNotification("Error");
                      }
                    );
                },
                (err) => {
                  console.log("err", err);
                  this.onNoClick();
                  this.showNotification("Error");
                }
              );
          } else {
            this._documentService
              .AddContent(
                this.getValueContentFromForm(this.selectedDocument.Id, tagIds)
              )
              .pipe(takeUntil(this._destroyed$))
              .subscribe(
                (result) => {
                  this._documentService
                    .UpdateContent(currentContent.Id, currentContent)
                    .subscribe(
                      (resUpdateContent) => {
                        if (this.selectedDocument.ParentID !== null) {
                          this._documentService
                            .Update(
                              this.selectedDocument.Id,
                              this.getValueFromForm()
                            )
                            .pipe(takeUntil(this._destroyed$))
                            .subscribe(
                              (resUpdate) => {
                                this._documentService
                                  .GetById(resUpdate.ParentID)
                                  .subscribe((resultAddDocument) => {});
                                result.IsActiveContent = true;
                                this._documentService
                                  .UpdateContent(result.Id, result)
                                  .subscribe(
                                    (resultContent) => {
                                      if (this.files.length > 0) {
                                        this.files.map((x) => {
                                          const formData = new FormData();
                                          formData.append("File", x);
                                          this.attachmentService
                                            .Add(formData, resultContent.Id)
                                            .pipe(takeUntil(this._destroyed$))
                                            .subscribe(
                                              (atts) => {
                                                this.showNotification(
                                                  Resources.resources
                                                    .successUpdated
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
                                      } else {
                                        // this.dialogRef.close();
                                        this.showNotification(
                                          Resources.resources
                                            .successUpdatedWhitoutFile
                                        );
                                        this.router.navigate([
                                          "documentation/docs",
                                        ]);
                                      }
                                    },
                                    (err) => {
                                      this.errors = err;
                                      this.onNoClick();
                                      this.showNotification("Error");
                                    }
                                  );
                              },
                              (err) => {
                                this.errors = err;
                                this.showNotification(
                                  Resources.resources.errorWhenUpdatingDocument
                                );
                              }
                            );
                        }

                        this.showNotification(
                          Resources.resources.successUpdatedWhitoutFile
                        );
                        this.router.navigate(["documentation/docs"]);
                      },
                      (err) => {
                        console.log(err);
                        this.onNoClick();
                        this.showNotification("Error");
                      }
                    );
                },
                (err) => {
                  console.log("err", err);
                  this.onNoClick();
                  this.showNotification("Error");
                }
              );
          }
        },
        (err) => {
          this.errors = { tags: err.Name };
          this.editForm.controls.tags.setErrors({ ServerValidation: true });
          this.onNoClick();
          this.showNotification("Error");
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

  /**
   * Dialog Default Callback
   */
  DIALOG_CALLBACK = (res: DialogResponse) => {
    this.showNotification(res.message);
  }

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

  addVersion() {
    this.Dialog(
      { title: this.titleVersion },
      VersionAddComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.fillLists();
        }
      }
    );
  }

  getValueFromForm(): DocumentDto {
    return new DocumentDto({
      CategoryId: this.editForm.value.CategoryId,
      ParentId:
        this.editForm.value.parentId != null
          ? this.editForm.value.parentId
          : this.initParentDocumentId,
      IsDraft: this.editForm.value.isDraft,
    });
  }

  getValueContentFromForm(
    documentId: number,
    tagIds: number[]
  ): DocumentContentDto {
    return new DocumentContentDto({
      DocumentId: documentId,
      VersionId: this.editForm.value.VersionId,
      Content: this.editForm.value.content,
      IsActiveContent: false,
      Order: this.editForm.value.order,
      Title: this.editForm.value.title,
      TagIds: tagIds,
    });
  }

  checkTagExists(tag: Tag): boolean {
    return this.allTags.filter(
      (x) => x.Name.toLowerCase() === tag.Name.toLowerCase()
    ).length > 0
      ? true
      : false;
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
    for (const item of files) {
      item.progress = 0;
      this.files.push(item);
    }
    this.uploadFilesSimulator(0);
  }

  /**
   * Delete file from files list
   * @param index (File index)
   */
  deleteFile(index: number) {
    this.allAttachments.splice(index, 1);
  }

  removeAttachment(index: number, attachmentId: number) {
    this.Dialog(
      {
        title: this.titleAttachment,
        attachmentId,
      },

      DeleteAttachmentComponent,

      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.allAttachments.splice(index, 1);
        }
      }
    );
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

  public ngOnDestroy(): void {
    this._destroyed$.next();
    this._destroyed$.complete();
  }

  onNoClick() {
    // this.dialogRef.close(null);
  }

  showNotification(message) {
    this._snackBar.open(message, "Ok", {
      duration: 3000,
    });
  }
}
