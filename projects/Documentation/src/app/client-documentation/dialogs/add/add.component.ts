import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Validation } from 'projects/Deals/src/app/common/validation.model';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material';

declare let tinymce: any;

export class Tag {
  name : string
}
@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {

  tinyConfig = null;
  editorLoading : boolean = true
  addForm : FormGroup

  //tags props
  visible = true;
  selectable = true;
  removable = true;
  addOnBlur = true;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  tags: Tag[] = [
    {name: 'Lemon'},
    {name: 'Lime'},
    {name: 'Apple'},
  ];

  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;

    // Add our fruit
    if ((value || '').trim()) {
      this.tags.push({name: value.trim()});
    }

    // Reset the input value
    if (input) {
      input.value = '';
    }
  }

  remove(tag: Tag): void {
    const index = this.tags.indexOf(tag);

    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  constructor(private fb : FormBuilder) { }

  ngOnInit() {
    this.initTinyEditor();
    this.initForm();
  }

  initTinyEditor(): void{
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
        const input = document.createElement('input');
        input.setAttribute('type', 'file');
        input.setAttribute('accept', 'image/*');


        input.onchange =  () => {
          const file = input.files[0];

          const reader = new FileReader();
          reader.onload = () => {
            const id = 'blobid' + (new Date()).getTime();
            const blobCache =  tinymce.activeEditor.editorUpload.blobCache;
            const result =  reader.result as string;
            const base64 = result.split(',')[1];
            const blobInfo = blobCache.create(id, file, base64);
            blobCache.add(blobInfo);

            cb(blobInfo.blobUri(), { title: file.name });
          };
          reader.readAsDataURL(file);
        };

        input.click();
      }

    };
  }

  initForm(): void{
    this.addForm = this.fb.group({
      title : ['' , [Validators.required]],
      parentId : ['',[Validators.required]],
      content : ['',[Validators.required]]
    });

    this.addForm.valueChanges.subscribe(v => console.log(v))
  }

  call(){
    console.log("Done  ?")
  }

}
