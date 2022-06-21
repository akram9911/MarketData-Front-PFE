import { COMMA, ENTER } from "@angular/cdk/keycodes";
import {
  Component,
  ElementRef,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatAutocompleteSelectedEvent } from "@angular/material/autocomplete";
import { MatChipInputEvent } from "@angular/material/chips";
import { EquityService } from "projects/ReferentialData/src/app/actions/services/equity.service";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { CorporateActionService } from "projects/ReferentialData/src/app/corporate-action/services/corporate-action.service";
import { forkJoin } from "rxjs";

@Component({
  selector: "isin-autocomplete",
  templateUrl: "./isin-autocomplete.component.html",
  styleUrls: ["./isin-autocomplete.component.scss"],
})
export class IsinAutocompleteComponent implements OnInit {
  // Autocomplete filtering method
  selectedIsins = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  @ViewChild("IsinInput") isinInput: ElementRef<HTMLInputElement>;
  searchIsinControl = new FormControl("");
  filteredIsins;
  isinsToUpdate = [];
  isins;

  @Output() isinSelected = new EventEmitter();

  constructor(
    private _bondService: BondService,
    private _equityService: EquityService,
    private _ostService: CorporateActionService
  ) {}

  ngOnInit(): void {
    this.searchIsinControl.valueChanges.subscribe((v) => {
      this._filterIsins(v);
    });
  }

  private _filterIsins(value: any) {
    forkJoin([
      this._bondService.AutoCompleteISIN(value),
      this._equityService.AutoCompleteISIN(value),
      this._ostService.AutoCompleteISIN(value),
    ]).subscribe((res: any) => {
      this.isins = res.flat();
    });
  }
  selected(event: MatAutocompleteSelectedEvent): void {
    this.selectedIsins.push(event.option.viewValue);
    this.isinSelected.emit(this.selectedIsins);

    this.isinInput.nativeElement.value = "";
    this.searchIsinControl.setValue(null);
  }
  resetIsins() {
    this.searchIsinControl.patchValue("");
    this.selectedIsins = [];
  }
  removeIsin(isin): void {
    const index = this.selectedIsins.indexOf(isin);
    if (index >= 0) {
      this.selectedIsins.splice(index, 1);
      this.isinSelected.emit(this.selectedIsins);
    }
  }
  add(event: MatChipInputEvent): void {
    const value = (event.value || "").trim();
    // Add our fruit
    if (value) {
      this.selectedIsins.push(value);
    }
    this.searchIsinControl.setValue(null);
  }
}
