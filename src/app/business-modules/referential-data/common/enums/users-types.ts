import { FormControl } from "@angular/forms";

export type KeyValType<T = number> = {
  ID: T;
  Name: string;
};

export type KeyValCtrlsType<T = number> = {
  ID: FormControl<T | null>;
  Name: FormControl<string | null>;
}