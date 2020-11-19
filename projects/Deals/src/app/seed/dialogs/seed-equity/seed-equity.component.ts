import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { CounterParty, Currency, DealStatus, DealType, Folder, User } from '../../../common/basic.model';
import { CounterPartyService, CurrenciesService, DealStatusService, DealTypeService, FolderService, UserService } from '../../../common/basic.service';
import { EquitySeedDto } from '../../models/equity-seed-dto.model';
import { SeedService } from '../../services/seed.service';

@Component({
  selector: 'app-seed-equity',
  templateUrl: './seed-equity.component.html',
  styleUrls: ['./seed-equity.component.scss']
})
export class SeedEquityComponent implements OnInit, OnDestroy {
  seedEquityForm: FormGroup;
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
    public dialogRef: MatDialogRef<SeedEquityComponent>,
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
    this.seedEquityForm = this.fb.group({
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
  }



  submit(): void {
    this.isLoadingResults = true;
    this.seedService
      .seedEquities(new EquitySeedDto(this.seedEquityForm.value))
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: `${this.seedEquityForm.value.bondCount} Equities created successfully.`,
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
