import { Desk } from "../../../models/configuration.model";

export class InstrumentConfiguration {
  ID: number;
  Desk: Desk;
  Instrument: string;
  Folder: string;
  ConfigurationID: number;
  IsDefault: boolean;
}

export const INSTRUMENT_CONFIGURATIONS = [
  {
    ID: 1,
    Desk: { ID: 1, Name: "MO" },
    Instrument: "Swap",
    Folder: "",
    ConfigurationID: 1,
    IsDefault: true,
  },
  {
    ID: 2,
    Desk: { ID: 2, Name: "SDM" },
    Instrument: "Swap",
    Folder: "",
    ConfigurationID: 1,
    IsDefault: true,
  },
];
