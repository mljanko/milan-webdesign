export const PACKAGE_BUDGET_OPTIONS = {
  starter: {
    packageLabel: "Starter Website",
    price: "ab CHF 1'200",
  },
  business: {
    packageLabel: "Business Website",
    price: "ab CHF 2'500",
  },
  premium: {
    packageLabel: "Premium Website",
    price: "ab CHF 4'500",
  },
} as const;

export type PackageParam = keyof typeof PACKAGE_BUDGET_OPTIONS;

export const INDIVIDUAL_PACKAGE_LABEL = "Individuelle Anfrage";
export const DEFAULT_BUDGET_OPTION = "";

export const PACKAGE_BUDGET_OPTION_LIST = Object.entries(
  PACKAGE_BUDGET_OPTIONS
).map(([key, option]) => ({
  key: key as PackageParam,
  ...option,
}));

export const PACKAGE_SELECT_OPTIONS = [
  ...PACKAGE_BUDGET_OPTION_LIST.map((option) => option.packageLabel),
  INDIVIDUAL_PACKAGE_LABEL,
];

export const BUDGET_SELECT_OPTIONS = [
  "Bis CHF 1'500",
  "CHF 1'500–3'000",
  "CHF 3'000–5'000",
  "Über CHF 5'000",
];

export function getPackageOptionByParam(param?: string) {
  if (!param) {
    return null;
  }

  if (!Object.prototype.hasOwnProperty.call(PACKAGE_BUDGET_OPTIONS, param)) {
    return null;
  }

  return PACKAGE_BUDGET_OPTIONS[param as PackageParam] ?? null;
}

export function getPackageOptionByLabel(label: string) {
  return (
    PACKAGE_BUDGET_OPTION_LIST.find(
      (option) => option.packageLabel === label
    ) ?? null
  );
}

export function getPackageContactHref(param: PackageParam) {
  return `/kontakt?paket=${param}`;
}
