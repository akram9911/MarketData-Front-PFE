import { Component, OnInit } from '@angular/core';
declare let tinymce: any;


@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {

  tinyConfig
  constructor() { }

  ngOnInit() {
    this.initTinyEditor();
  }

  initTinyEditor(){
    this.tinyConfig = {
      external_plugins: {
        tiny_mce_wiris: "http://localhost:4200/assets/plugin.min.js",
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

}
