export const formatNumber = (value: number, decimals = 2): string => {
  if (!Number.isFinite(value)) return "0";

  const absolute = Math.abs(value);
  if (absolute < 1000) {
    return value.toLocaleString("en-US", {
      maximumFractionDigits: decimals,
    });
  }

  const suffixes = [
    { value: 1e12, suffix: "T" },
    { value: 1e9, suffix: "B" },
    { value: 1e6, suffix: "M" },
    { value: 1e3, suffix: "K" },
  ];

  const suffix = suffixes.find((item) => absolute >= item.value);
  if (!suffix) return value.toFixed(decimals).replace(/\.?0+$/, "");

  const scaled = value / suffix.value;
  const maximumFractionDigits = Math.abs(scaled) >= 100 ? 0 : 1;
  return `${scaled.toFixed(maximumFractionDigits).replace(/\.0$/, "")}${suffix.suffix}`;
};
