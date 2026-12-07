const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

/** 6500 -> "$6,500" */
export const formatPrice = (value: number): string => mxn.format(value).replace(/\s?MXN$/, "");
