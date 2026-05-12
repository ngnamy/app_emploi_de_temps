export function parseLine(line: string, delimiter = ','): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (const char of line) {
    if (char === '"') { inQuotes = !inQuotes }
    else if (char === delimiter && !inQuotes) { result.push(current.trim()); current = '' }
    else { current += char }
  }
  result.push(current.trim())
  return result
}

export function parseCSV(raw: string, delimiter = ','): { headers: string[]; rows: string[][] } {
  const lines = raw.trim().split('\n')
  return {
    headers: parseLine(lines[0], delimiter),
    rows: lines.slice(1).map(l => parseLine(l, delimiter)),
  }
}
