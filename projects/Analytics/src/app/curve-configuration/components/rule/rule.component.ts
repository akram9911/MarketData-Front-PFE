import { Component, Input, OnInit } from "@angular/core";
import { CurveRule } from "../../models/rule.model";

@Component({
  selector: "app-rule",
  templateUrl: "./rule.component.html",
  styleUrls: ["./rule.component.scss"],
})
export class RuleComponent implements OnInit {
  constructor() {}

  @Input() rule: CurveRule;
  INPUTS = ["Currency", "Frequency", "Leg Type"];

  OPERATORS = [
    "Equals",
    "Greater than",
    "Greater than or equals",
    "Less than",
    "Less than",
  ];

  ngOnInit(): void {}
}
