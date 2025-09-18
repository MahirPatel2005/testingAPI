import { NextResponse } from 'next/server'
import { getCompaniesCollection } from '../../../../../lib/db'

export async function GET(request, { params }) {
  const benefit = params.benefit || ''
  const col = await getCompaniesCollection()
  // substring match, case-insensitive
  const docs = await col.find({ benefits: { $elemMatch: { $regex: benefit, $options: 'i' } } }).toArray()
  return NextResponse.json(docs)
}
