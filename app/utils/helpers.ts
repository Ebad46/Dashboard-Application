export const parseNumber = (value: any): number => {
  if (value === null || value === undefined || value === '') return 0
  
  const stringValue = String(value).trim()
  let cleanValue = stringValue.replace('%', '').trim()
  const hasParentheses = /\(.*\)/.test(cleanValue)
  const hasMinus = cleanValue.includes('-')
  const numericString = cleanValue.replace(/[^0-9.]/g, '')
  let parsed = parseFloat(numericString)
  
  if (isNaN(parsed)) return 0
  if (hasParentheses || hasMinus) {
    return -Math.abs(parsed)
  }
  return Math.abs(parsed)
}

export const formatCurrency = (value: number): string => {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}

export const formatNumber = (value: number): string => {
  return value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export const monthOrder: { [key: string]: number } = {
  'JANUARY': 1,
  'FEBRUARY': 2,
  'MARCH': 3,
  'APRIL': 4,
  'MAY': 5,
  'JUNE': 6,
  'JULY': 7,
  'AUGUST': 8,
  'SEPTEMBER': 9,
  'OCTOBER': 10,
  'NOVEMBER': 11,
  'DECEMBER': 12,
  'JAN': 1,
  'FEB': 2,
  'MAR': 3,
  'APR': 4,
  'JUL': 7,
  'AUG': 8,
  'SEP': 9,
  'OCT': 10,
  'NOV': 11,
  'DEC': 12,
}

export const sortMonths = (months: string[]): string[] => {
  return [...months].sort((a, b) => (monthOrder[a.toUpperCase()] || 0) - (monthOrder[b.toUpperCase()] || 0))
}

export const getPercentChange = (current: number, previous: number): number => {
  if (previous === 0) return 0
  return ((current - previous) / Math.abs(previous)) * 100
}
