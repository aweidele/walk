export const roundToDecimal = (num, decimals) => {
  const dec = Math.pow(10, decimals);
  return Math.round(num * dec) / dec;
};
