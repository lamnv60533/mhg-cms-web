declare global {
  interface Number {
    formatWithCommas(decimalPlaces?: number): string;
  }
}

Number.prototype.formatWithCommas = function () {
  return this.toLocaleString("en-US");
};

function formatNumberWithCommas(numberString: string) {
  const [integerPart, decimalPart] = numberString.split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
}

export { formatNumberWithCommas };
