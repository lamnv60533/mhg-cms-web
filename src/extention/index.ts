declare global {
  interface Number {
    formatWithCommas(decimalPlaces?: number): string;
  }
}

Number.prototype.formatWithCommas = function () {
  return this.toLocaleString("en-US");
};

export {};
