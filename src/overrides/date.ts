Date.prototype.increment = function (type: 'month' | 'day' | 'hour' | 'minute' | 'second', value: number) {
  switch (type) {
    case 'month':
      this.setMonth(this.getMonth() + value)
      break
    case 'day':
      this.setDate(this.getDate() + value)
      break
    case 'hour':
      this.setHours(this.getHours() + value)
      break
    case 'minute':
      this.setMinutes(this.getMinutes() + value)
      break
    case 'second':
      this.setSeconds(this.getSeconds() + value)
      break
    default:
      throw `Unknown type: ${type}`
  }
  return this
}

Date.prototype.resetTime = function () {
  this.setUTCHours(0, 0, 0, 0)
  return this
}

Date.prototype.before = function (
  reference: Date | null,
  type: 'month' | 'day' | 'hour' | 'minute' | 'second' = 'day',
  value: number = 0,
) {
  reference = (reference ?? new Date()).increment(type, value)
  return this.getTime() < reference!.getTime()
}

Date.prototype.after = function (
  reference: Date | null,
  type: 'month' | 'day' | 'hour' | 'minute' | 'second' = 'day',
  value: number = 0,
) {
  reference = (reference ?? new Date()).increment(type, value)
  return this.getTime() > reference!.getTime()
}

Date.prototype.dateDiff = function (reference: Date) {
  const base = new Date(this),
    ref = new Date(reference)

  base.resetTime()
  ref.resetTime()

  return Math.floor(Math.abs(base.getTime() - ref.getTime()) / 86400000)
}
