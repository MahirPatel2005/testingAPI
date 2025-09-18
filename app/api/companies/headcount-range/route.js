import { NextResponse } from 'next/server'
import { getCompaniesCollection } from '../../../../lib/db'

export async function GET(request) {
  const url = new URL(request.url)
  const minRaw = url.searchParams.get('min')
  const maxRaw = url.searchParams.get('max')

  const parseNumber = (v) => {
    if (v === null) return null
    const n = Number(v)
    if (Number.isNaN(n)) return undefined
    return n
  }

  const min = parseNumber(minRaw)
  const max = parseNumber(maxRaw)

  if (min === undefined || max === undefined) {
    return NextResponse.json({ error: 'Invalid min or max' }, { status: 400 })
  }

  const col = await getCompaniesCollection()
  const filter = {}
  if (min !== null) filter.headcount = { ...filter.headcount, $gte: min }
  if (max !== null) filter.headcount = { ...filter.headcount, $lte: max }

  const docs = await col.find(filter).toArray()
  return NextResponse.json(docs)
}
