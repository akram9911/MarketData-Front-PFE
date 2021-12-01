import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-import-curve',
  templateUrl: './import-curve.component.html',
  styleUrls: ['./import-curve.component.scss']
})
export class ImportCurveComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


  uploadedfiles(ev) {
    console.log(ev)
  }
}
