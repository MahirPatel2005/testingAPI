import { NextResponse } from 'next/server'
import { getCompaniesCollection } from '../../../../../lib/db'

export async function GET(request, { params }) {
  const location = params.location || ''
  const col = await getCompaniesCollection()
  const docs = await col.find({ location: { $regex: `^${location}$`, $options: 'i' } }).toArray()
  return NextResponse.json(docs)
}
