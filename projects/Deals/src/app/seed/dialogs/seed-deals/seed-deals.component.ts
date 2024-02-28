import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Observable, Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import {
  CounterParty,
  Currency,
  DealStatus,
  DealType,
  Folder,
  User,
} from "../../../common/basic.model";
import {
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  DealTypeService,
  FolderService,
  UserService,
} from "../../../common/basic.service";
import { SeedService } from "../../services/seed.service";
import {
  BondSeedDto,
  EquitySeedDto,
  FxForwardSeedDto,
  FxSpotSeedDto,
  IamSeedDto,
  RepoSeedDto,
  SwapSeedDto,
} from "../../models/seed-dto.model";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

export enum SeedCategory {
  Bond = 1,
  Equity,
  FxSpot,
  FxForward,
  Swap,
  Repo,
  Iam,
}

@Component({
  selector: "app-seed-deals",
  templateUrl: "./seed-deals.component.html",
  styleUrls: ["./seed-deals.component.scss"],
})
export class SeedDealsComponent implements OnInit, OnDestroy {
  seedForm: UntypedFormGroup;
  isLoadingResults = false;
  errors;

  currencies: Currency[] = [];
  dealtypes: DealType[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  saveToDBFlag = true;

  private _destroyed$ = new Subject();

  constructor(
    private seedService: SeedService,
    private _currencyService: CurrenciesService,
    private _dealTypeService: DealTypeService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    public dialogRef: MatDialogRef<SeedDealsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder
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
    switch (this.data.value) {
      case SeedCategory.Bond:
        this.seedForm = this.fb.group({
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
        break;
      case SeedCategory.Equity:
        this.seedForm = this.fb.group({
          EquityCount: [0, [Validators.required]],
          Currencies: [[]],
          DealTypes: [[]],
          DealStatuses: [[]],
          Folders: [[]],
          Users: [[]],
          CounterParties: [[]],
          TradeDateStart: [new Date(), [Validators.required]],
          TradeDateEnd: [new Date(), [Validators.required]],
          SettlementDateStart: [new Date(), [Validators.required]],
          SettlementDateEnd: [new Date(), [Validators.required]],
        });
        break;
      case SeedCategory.FxSpot:
        this.seedForm = this.fb.group({
          FxSpotCount: [0, [Validators.required]],
          CCY1: [[]],
          CCY2: [[]],
          DealStatuses: [[]],
          Folders: [[]],
          Users: [[]],
          CounterParties: [[]],
          TradeDateStart: [new Date(), [Validators.required]],
          TradeDateEnd: [new Date(), [Validators.required]],
          ValueDateStart: [new Date(), [Validators.required]],
          ValueDateEnd: [new Date(), [Validators.required]],
        });
        break;
      case SeedCategory.FxForward:
        this.seedForm = this.fb.group({
          FxForwardCount: [0, [Validators.required]],
          CCY1: [[]],
          CCY2: [[]],
          DealStatuses: [[]],
          Folders: [[]],
          Users: [[]],
          CounterParties: [[]],
          TradeDateStart: [new Date(), [Validators.required]],
          TradeDateEnd: [new Date(), [Validators.required]],
          ValueDateStart: [new Date(), [Validators.required]],
          ValueDateEnd: [new Date(), [Validators.required]],
          MaturityDateStart: [new Date(), [Validators.required]],
          MaturityDateEnd: [new Date(), [Validators.required]],
        });
        break;
      case SeedCategory.Swap:
        this.seedForm = this.fb.group({
          SwapCount: [0, [Validators.required]],
          DealStatuses: [[]],
          Folders: [[]],
          Users: [[]],
          CounterParties: [[]],
          TradeDateStart: [new Date(), [Validators.required]],
          TradeDateEnd: [new Date(), [Validators.required]],
          MaturityDateStart: [new Date(), [Validators.required]],
          MaturityDateEnd: [new Date(), [Validators.required]],
        });
        break;
      case SeedCategory.Repo:
        this.seedForm = this.fb.group({
          RepoCount: [0, [Validators.required]],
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
          MaturityDateStart: [new Date(), [Validators.required]],
          MaturityDateEnd: [new Date(), [Validators.required]],
        });
        break;
      case SeedCategory.Iam:
        this.seedForm = this.fb.group({
          IamCount: [0, [Validators.required]],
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
          MaturityDateStart: [new Date(), [Validators.required]],
          MaturityDateEnd: [new Date(), [Validators.required]],
        });
        break;
    }
  }

  submit(): void {
    this.isLoadingResults = true;
    let obs: Observable<any> = new Observable();
    switch (this.data.value) {
      case SeedCategory.Bond:
        obs = this.saveToDBFlag
          ? this.seedService.seedBonds(new BondSeedDto(this.seedForm.value))
          : this.seedService.seedBondsExcel(
              new BondSeedDto(this.seedForm.value)
            );
        break;
      case SeedCategory.Equity:
        obs = this.saveToDBFlag
          ? this.seedService.seedEquities(
              new EquitySeedDto(this.seedForm.value)
            )
          : this.seedService.seedEquitiesExcel(
              new EquitySeedDto(this.seedForm.value)
            );
        break;
      case SeedCategory.FxSpot:
        obs = this.saveToDBFlag
          ? this.seedService.seedFxSpots(new FxSpotSeedDto(this.seedForm.value))
          : this.seedService.seedFxSpotsExcel(
              new FxSpotSeedDto(this.seedForm.value)
            );
        break;
      case SeedCategory.FxForward:
        obs = this.saveToDBFlag
          ? this.seedService.seedFxForwards(
              new FxForwardSeedDto(this.seedForm.value)
            )
          : this.seedService.seedFxForwardsExcel(
              new FxForwardSeedDto(this.seedForm.value)
            );
        break;
      case SeedCategory.Swap:
        obs = this.saveToDBFlag
          ? this.seedService.seedSwaps(new SwapSeedDto(this.seedForm.value))
          : this.seedService.seedSwapsExcel(
              new SwapSeedDto(this.seedForm.value)
            );
        break;
      case SeedCategory.Repo:
        obs = this.saveToDBFlag
          ? this.seedService.seedRepos(new RepoSeedDto(this.seedForm.value))
          : this.seedService.seedReposExcel(
              new RepoSeedDto(this.seedForm.value)
            );
        break;
      case SeedCategory.Iam:
        obs = this.saveToDBFlag
          ? this.seedService.seedIams(new IamSeedDto(this.seedForm.value))
          : this.seedService.seedIamsExcel(new IamSeedDto(this.seedForm.value));
        break;
    }

    obs.pipe(takeUntil(this._destroyed$)).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: `${this.seedForm.value.bondCount} Elements created successfully.`,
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
