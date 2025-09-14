interface Date {
  increment(type: 'month' | 'day' | 'hour' | 'minute' | 'second', value: number)
  before(reference: Date | null, type: 'month' | 'day' | 'hour' | 'minute' | 'second' = 'day', value: number = 0)
  after(reference: Date | null, type: 'month' | 'day' | 'hour' | 'minute' | 'second' = 'day', value: number = 0)
  resetTime()
  dateDiff(reference: Date): number
}
