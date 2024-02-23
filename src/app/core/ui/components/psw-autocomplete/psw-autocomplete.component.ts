import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { UntypedFormControl } from "@angular/forms";
import { Observable } from "rxjs";
import { map, startWith } from "rxjs/operators";

@Component({
  selector: "psw-autocomplete",
  templateUrl: "./psw-autocomplete.component.html",
  styleUrls: ["./psw-autocomplete.component.scss"],
})
export class PswAutocompleteComponent implements OnInit {
  @Input() displayProp;
  @Input() valueProp;
  @Input() items = [];
  @Input() appearance = "standard";
  @Input() isCurrency = false;
  @Input() multiple = false;
  @Input() initialValue;
  @Input() label = ""
  @Output() selected = new EventEmitter();

  searchControl: UntypedFormControl;
  filteredItems: Observable<any[]>;
  selectedItems = [];

  constructor() {}

  ngOnInit(): void {
    this.searchControl = new UntypedFormControl(
      this.items.find((x) => x[this.valueProp] === this.initialValue)
    );
    this.filteredItems = this.searchControl.valueChanges.pipe(
      startWith(""),
      map((value) => this._filter(value))
    );
  }

  selectItem(event) {
    const { value } = event.option;
    if (this.multiple) {
      this.selectedItems.push(value);
      this.selected.emit(this.selectedItems);
    } else {
      this.selected.emit(value);
    }
  }

  private _filter(value: string): any[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.items.filter((x) =>
        x[this.displayProp].toLowerCase().includes(filterValue)
      );
    }
  }
  //arrow function to bind this to the scope of the component instead of MatAutocomplete
  displayFn = (e: any) => {
    return e?.[this.displayProp];
  };
  resetSelectedItems() {
    this.searchControl.patchValue("");
    this.selectedItems = [];
    this.selected.emit(this.multiple ? [] : null);
  }
}
