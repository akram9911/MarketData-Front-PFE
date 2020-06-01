import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from "@angular/core";
import { environment } from "src/environments/environment";
import { FormGroup, FormBuilder, Validators, FormControl } from "@angular/forms";
import { Validation } from "projects/Deals/src/app/common/validation.model";
import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { MatChipInputEvent, MatAutocomplete, MatAutocompleteSelectedEvent } from "@angular/material";
import { CategoryService } from "../../../documentation-categories/services/category.service";
import { Category } from "../../../documentation-categories/models/category.model";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { TagService } from '../../../documentation-tags/service/tag.service';
import { Tag } from '../../../documentation-tags/models/tag.model';
import { Observable, of, forkJoin } from 'rxjs';
import { startWith, map } from 'rxjs/operators';

declare let tinymce: any;


@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit, OnDestroy {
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

  @ViewChild('tagInput', {static : false, read : ElementRef } ) tagInput: ElementRef<HTMLInputElement>;
  @ViewChild('auto' , {static : false}) matAutocomplete: MatAutocomplete;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];


  errors
  categories: Category[] = [];

  constructor(
    private _categoryService: CategoryService,
    private _tagService : TagService,
    private fb: FormBuilder
  ) {}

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
      height: 500,
      menubar: true,
      plugins: [
        "advlist autolink lists link image charmap print image code ",
        "preview anchor searchreplace visualblocks code",
        "fullscreen insertdatetime media table paste",
        "help wordcount",
      ],
      toolbar:
        "undo redo | formatselect | bold italic | \
        forecolor backcolor | \
        tiny_mce_wiris_formulaEditor | \
        alignleft aligncenter alignright alignjustify | \
        bullist numlist outdent indent | image | code | help",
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
    this.addForm = this.fb.group({
      title: ["", [Validators.required,ServerValidation]],
      CategoryId: [null, [Validators.required, ServerValidation]],
      parentId: ["", [ServerValidation]],
      content: ["", [Validators.required,]],
      tags : [null, [ServerValidation]]
    });

    this.filteredTags = this.tagControl.valueChanges.pipe(
      startWith(null),
      map((value: string | null) => value ? this._filter(value) : this.allTags.slice()));
  }

  private _filter(value: string): Tag[] {
    const filterValue = value.toLowerCase();
    return this.allTags.filter(tag => tag.Name.toLowerCase().indexOf(filterValue) === 0);
  }

  // Tags autocomplete event handlers
  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;
    // Add our fruit
    if ((value || '').trim()) {
      this.tags.push(new Tag(value.trim()));
    }
    // Reset the input value
    if (input) {
      input.value = '';
    }
    this.tagControl.setValue(null);
  }

  remove(tag: Tag): void {
    const index = this.tags.indexOf(this.tags.filter(x => x.Name === tag.Name)[0]);
    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.tags.push(this.allTags.filter(x => x.Name === event.option.viewValue)[0]);
    this.tagInput.nativeElement.value = null;
    this.tagControl.setValue(null);
  }


  fillLists(): void {
    this._categoryService.GetAll().subscribe(
      (res) => {
        this.categories = res;
      },
      (err) => {
        console.log("Error loading categories !");
      }
    );

    this._tagService.GetAll().subscribe(res => {
      this.allTags = res
    },
    (err) => {
      console.log("Error loading tags !");
    })
  }

  submit():void {
    //Add new tags
    let tagobs : Observable<Tag>[] = [];
    this.tags.map(t => {
      if(t.Id == null){
        tagobs.push(this._tagService.Add(t))
      }else{
        tagobs.push(of(t))
      }
    })
    //Forcing the observable to fork even if there is no tags
    tagobs.push(of(null));

    forkJoin(tagobs).subscribe(res => {
      //Create the document
    }, err => {
      this.errors = {tags : err.Name}
      this.addForm.controls['tags'].setErrors({ServerValidation: true});

    })




  }


  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.

  }




}
