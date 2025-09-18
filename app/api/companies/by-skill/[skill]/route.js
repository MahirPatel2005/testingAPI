import { NextResponse } from 'next/server'
import { getCompaniesCollection } from '../../../../../lib/db'

export async function GET(request, { params }) {
  const skill = params.skill || ''
  const col = await getCompaniesCollection()
  const docs = await col.find({ 'hiringCriteria.skills': { $elemMatch: { $regex: `^${skill}$`, $options: 'i' } } }).toArray()
  return NextResponse.json(docs)
}
