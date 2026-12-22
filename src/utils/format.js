export function money(n) {
  const value = Number(n) || 0;
  return (
    "GHS " +
    value.toLocaleString("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
