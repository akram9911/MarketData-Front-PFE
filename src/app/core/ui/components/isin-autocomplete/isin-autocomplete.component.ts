import { COMMA, ENTER } from "@angular/cdk/keycodes";
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { UntypedFormControl } from "@angular/forms";
import { MatLegacyAutocompleteSelectedEvent as MatAutocompleteSelectedEvent } from "@angular/material/legacy-autocomplete";
import { MatLegacyChipInputEvent as MatChipInputEvent } from "@angular/material/legacy-chips";
import { DealService } from "projects/Deals/src/app/deals-hub/services/deal.service";
import { forkJoin } from "rxjs";
import { EquityService } from "src/app/business-modules/referential-data/actions/services/equity.service";
import { BondService } from "src/app/business-modules/referential-data/bonds/services/bond.service";
import { CorporateActionService } from "src/app/business-modules/referential-data/corporate-action/services/corporate-action.service";
import { IndiceService } from "src/app/business-modules/referential-data/indices/services/indice.service";
import { VLOpcvmService } from "src/app/business-modules/market-data/opcvm/services/opcvm.service";
import { OpcvmSearchCriteria } from "src/app/business-modules/referential-data/opcvm/models/opcvm-search-criteria.model";
import { OpcvmService } from "src/app/business-modules/referential-data/opcvm/services/opcvm.service";
import { Opcvm } from "src/app/business-modules/referential-data/opcvm/models/opcvm.model";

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
  searchIsinControl = new UntypedFormControl("");
  filteredIsins;
  isinsToUpdate = [];
  isins: any[];

  @Output() isinSelected = new EventEmitter();
  @Input() type: "dealHub" | "bond" | "equity" | "opcvm" | "indice"| "vlopcvm" | "corporateAction" = "bond" ;
  @Input() appearance: "outline" | "standard" = "standard";
  @Input() multiple: boolean = false;
  @Input() label = "Isins";
  @Input() WithIds = false;
  @Input() blackListedIsins: string[] = [];
  @Input() preselectedIsin = null;
  @Input() obligatoire: boolean = false;

  service;

  constructor(
    private _bondService: BondService,
    private _equityService: EquityService,
    private _ostService: CorporateActionService,
    private _dealsHubService: DealService,
    private _indiceService:IndiceService,
    private _vlopcvmService: VLOpcvmService,
    private _opcvmService: OpcvmService
  ) {}

  ngOnInit(): void {
    this.service = this.getService();
    this.searchIsinControl.valueChanges.subscribe((v) => {
      this._filterIsins(v);
    });
    this.loadIsins();
  }

  loadIsins(): void {

    if (!this.multiple && this.WithIds) {
      if(this.preselectedIsin!=null){
      this.service.GetById(this.preselectedIsin).subscribe(res => {
        this.selectedIsins.push({
          ID : this.preselectedIsin,
          Isin : res.Isin
        })
      })
    }
    }
  }

  getService() {
    switch (this.type) {
      case "bond":
        return this._bondService;
      case "equity":
        return this._equityService;
      case "corporateAction":
        return this._ostService;
      case "dealHub":
        return this._dealsHubService;
     case "indice":
        return this._indiceService;
     case "opcvm":
        return this._opcvmService;
     case "vlopcvm":
        return this._vlopcvmService;
    }
  }

  private _filterIsins(value: string) {
    if (this.WithIds) {
      this.service.AutoCompleteISINWithIds(value).subscribe((res: any) => {
        this.isins = res.filter((x) => !this.blackListedIsins.includes(x.Isin));
      });
    } else {
      this.service.AutoCompleteISIN(value).subscribe((res: any) => {
        this.isins = res.filter((x) => !this.blackListedIsins.includes(x));
      });
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    if (this.multiple) {
      this.selectedIsins.push(event.option.viewValue);
      this.isinSelected.emit(this.selectedIsins);
    } else {
      if (this.selectedIsins.length === 0) {
        this.selectedIsins.push(event.option.value);
        this.isinSelected.emit(this.selectedIsins[0]);
        this.isinInput.nativeElement.disabled = true;
      }
    }

    this.searchIsinControl.setValue(null);
    this.isinInput.nativeElement.value = "";
    this.isins = [];
  }
  resetIsins() {
    this.searchIsinControl.patchValue("");
    this.selectedIsins = [];
    this.isinSelected.emit(this.multiple ? [] : null);
    this.isinInput.nativeElement.disabled = false;
  }
  removeIsin(isin): void {
    const index = this.selectedIsins.indexOf(isin);
    if (index >= 0) {
      this.selectedIsins.splice(index, 1);
      this.isinSelected.emit(this.selectedIsins);
      this.isinInput.nativeElement.disabled = !(
        !this.multiple && this.selectedIsins.length === 0
      );
    }
  }
  add(event: MatChipInputEvent): void {
    const value = (event.value || "").trim();
    // Add our fruit
    if (this.multiple) {
      if (this.isins.includes(value)) {
        this.selectedIsins.push(value);
      }
    }
  }
}
