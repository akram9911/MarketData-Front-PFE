import * as moment from 'moment';
import { SecurityClaim } from 'projects/Security/src/app/security-claims/models/security-claim.model';

export class LocalUser{
    Id: number;
    username: string;
    password: string;
    firstName: string;
    lastName: string;
    email: string;
    token: string;
    refreshToken: string;
    expiresIn : moment.Moment
    AD : boolean = false
    QR : any
    debug : boolean;

    claims : SecurityClaim[]

    public constructor(init?:Partial<LocalUser>) {
      Object.assign(this, init);
  }
}
