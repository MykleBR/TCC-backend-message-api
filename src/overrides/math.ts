Math.fround = function (value: number, precision: number = 0) {
  const base = Math.pow(10.0, precision)
  return Math.round(value * base) / base
}
