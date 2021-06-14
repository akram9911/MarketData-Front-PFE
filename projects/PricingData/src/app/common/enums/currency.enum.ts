export enum Currency {
  EUR = 1,
  USD,
  MAD,
  JPY,
  GBP,
  CHF,
  CAD,
  DKK,
  AED,
  SEK,
  KWD,
}

export const CurrencyMap = new Map<number, string>([
  [Currency.EUR, "EUR"],
  [Currency.USD, "USD"],
  [Currency.MAD, "MAD"],
  [Currency.JPY, "JPY"],
  [Currency.GBP, "GBP"],
  [Currency.CHF, "CHF"],
  [Currency.CAD, "CAD"],
  [Currency.DKK, "DKK"],
  [Currency.AED, "AED"],
  [Currency.SEK, "SEK"],
  [Currency.KWD, "KWD"],
]);
