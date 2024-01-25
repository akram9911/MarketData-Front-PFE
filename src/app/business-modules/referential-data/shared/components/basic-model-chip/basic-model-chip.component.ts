import { Component, Input, OnInit } from '@angular/core';
import { BasicTypes } from '../../../basic/services/basic-factory';
import { BasicTypeGetterService } from '../../../basic/services/basic-type-getter.service';

@Component({
  selector: 'basic-model-chip',
  templateUrl: './basic-model-chip.component.html',
  styleUrls: ['./basic-model-chip.component.scss']
})
export class BasicModelChipComponent implements OnInit {


  @Input() element = null
  constructor() { }

  ngOnInit(): void {
  }



}
