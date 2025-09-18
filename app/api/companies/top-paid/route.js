import { NextResponse } from 'next/server'
import { getCompaniesCollection } from '../../../../lib/db'

export async function GET(request) {
  const url = new URL(request.url)
  let limit = parseInt(url.searchParams.get('limit') || '5', 10)
  if (Number.isNaN(limit)) limit = 5
  limit = Math.min(Math.max(limit, 1), 50)

  const col = await getCompaniesCollection()
  const docs = await col.find({})
    .sort({ 'salaryBand.base': -1 })
    .limit(limit)
    .toArray()

  return NextResponse.json(docs)
}
