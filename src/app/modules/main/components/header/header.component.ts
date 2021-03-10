import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ClaimVerifier } from 'src/app/auth/_helpers/claim-verifier.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection : ChangeDetectionStrategy.OnPush
})
export class HeaderComponent implements OnInit {

  constructor(private claimVerifier : ClaimVerifier) { }

  Verifiy(projs : string[]) : boolean{
    return this.claimVerifier.Verifiy(projs)
  }

  ngOnInit() {
  }

}
