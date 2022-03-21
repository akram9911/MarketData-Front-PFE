import { Action } from '@ngrx/store';


export enum AuthActionTypes {
  LOGIN = '[Auth] Login',
  LOGOUT = '[Auth] Logout'
}

export class LogIn implements Action {
  readonly type = AuthActionTypes.LOGIN;
  constructor(public payload: any) {}
}
export class LogOut implements Action {
  readonly type = AuthActionTypes.LOGOUT;
}



export type All =
  | LogIn
  | LogOut;
