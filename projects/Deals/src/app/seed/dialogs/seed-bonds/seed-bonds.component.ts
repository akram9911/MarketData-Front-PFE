import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";

import { of, Subject } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  DealType,
  DealStatus,
  Folder,
  CounterParty,
  Currency,
  User,
} from "../../../common/basic.model";
import {
  DealTypeService,
  DealStatusService,
  FolderService,
  CounterPartyService,
  CurrenciesService,
  UserService,
} from "../../../common/basic.service";
import { BondSeedDto } from "../../models/bond-seed-dto.model";
import { SeedService } from "../../services/seed.service";

@Component({
  selector: "app-seed-bonds",
  templateUrl: "./seed-bonds.component.html",
  styleUrls: ["./seed-bonds.component.scss"],
})
export class SeedBondsComponent implements OnInit, OnDestroy {
  seedBondForm: FormGroup;
  isLoadingResults = false;
  errors;

  currencies: Currency[] = [];
  dealtypes: DealType[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  private _destroyed$ = new Subject();

  constructor(
    private seedService: SeedService,
    private _currencyService: CurrenciesService,
    private _dealTypeService: DealTypeService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    public dialogRef: MatDialogRef<SeedBondsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initLists();
    this.initForm();
  }

  initLists(): void {
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this._dealTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dealtypes = res));
    this._dealStatusService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dealstatus = res));
    this._folderService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.folders = res;
      });
    this._userService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.users = res;
      });
    this._counterPartyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.counterParties = res;
      });
  }

  initForm(): void {
    this.seedBondForm = this.fb.group({
      BondCount: [0, [Validators.required]],
      Currencies: [[]],
      DealTypes: [[]],
      DealStatuses: [[]],
      Folders: [[]],
      Users: [[]],
      CounterParties: [[]],
      TradeDateStart: [new Date(), [Validators.required]],
      TradeDateEnd: [new Date(), [Validators.required]],
      ValueDateStart: [new Date(), [Validators.required]],
      ValueDateEnd: [new Date(), [Validators.required]],
    });
  }



  submit(): void {
    this.isLoadingResults = true;
    this.seedService
      .seedBonds(new BondSeedDto(this.seedBondForm.value))
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: `${this.seedBondForm.value.bondCount} Bonds created successfully.`,
          });
        },
        (err) => {
          this.errors = err;
          this.isLoadingResults = false;
        },
        () => {
          this.isLoadingResults = false;
        }
      );
  }

  onNoClick() {
    this.dialogRef.close();
  }

  ngOnDestroy(): void {
    this._destroyed$.next();
    this._destroyed$.complete();
  }
}
