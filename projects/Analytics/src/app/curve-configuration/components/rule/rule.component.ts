import { Component, Input, OnInit } from "@angular/core";
import { BasicTypes as DealsBasicTypes } from "projects/Deals/src/app/basic/services/basic-factory.service";
import {
  BasicServiceFactory,
  BasicTypes as ReferentialBasicTypes,
} from "projects/ReferentialData/src/app/basic/services/basic-factory";
import { CurveRule } from "../../models/rule.model";

@Component({
  selector: "app-rule",
  templateUrl: "./rule.component.html",
  styleUrls: ["./rule.component.scss"],
})
export class RuleComponent implements OnInit {
  constructor(private basicFactory: BasicServiceFactory) {}

  @Input() rule: CurveRule;
  values;
  INPUTS = [
    {
      name: "Currency",
      model: ReferentialBasicTypes.Currencies,
      project: "referential",
    },
    {
      name: "Bond SubClass",
      model: ReferentialBasicTypes.BondSubClass,
      project: "referential",
    },
    {
      name: "Sector",
      model: ReferentialBasicTypes.Sectors,
      project: "referential",
    },
    {
      name: "Fixing Frequency",
      model: ReferentialBasicTypes.Frequency,
      project: "referential",
    },
    {
      name: "Leg One Frequency",
      model: ReferentialBasicTypes.Frequency,
      project: "referential",
    },
    {
      name: "Leg Two Frequency",
      model: ReferentialBasicTypes.Frequency,
      project: "referential",
    },
  ];

  OPERATORS = [
    "Equals",
    "Greater than",
    "Greater than or equals",
    "Less than",
    "Less than",
  ];

  ngOnInit(): void {
    this.loadValues();
  }

  loadValues(): void {
    const service = this.basicFactory.Get(this.rule.inputOne.model);
    service.getAll().subscribe((res) => {
      this.values = res;
    });
  }
}
