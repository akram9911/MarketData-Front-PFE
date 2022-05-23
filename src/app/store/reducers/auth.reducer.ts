import { LocalUser } from "src/app/auth/models/user.model";
import { All, AuthActionTypes } from "../actions/auth.action";

export interface State {
  isLoggedIn: boolean;
  user: LocalUser;
}

export const initialState: State = {
  isLoggedIn: false,
  user: null,
};

export function reducer(state = initialState, action: All): State {
  switch (action.type) {
    case AuthActionTypes.LOGIN: {
      return {
        isLoggedIn: true,
        user: action.payload,
      };
    }
    case AuthActionTypes.LOGOUT: {
      return {
        isLoggedIn: false,
        user: null,
      };
    }
    default: {
      return state;
    }
  }
}
