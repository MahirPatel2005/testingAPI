import { NextResponse } from 'next/server'
import { getCompaniesCollection } from '../../../../lib/db'

export async function GET(request) {
  const url = new URL(request.url)
  const name = url.searchParams.get('name') || ''
  const location = url.searchParams.get('location') || ''
  const skill = url.searchParams.get('skill') || ''

  const col = await getCompaniesCollection()
  const filter = {}

  if (name) {
    filter.name = { $regex: name, $options: 'i' }
  }
  if (location) {
    filter.location = { $regex: location, $options: 'i' }
  }
  if (skill) {
    filter['hiringCriteria.skills'] = { $elemMatch: { $regex: `^${skill}$`, $options: 'i' } }
  }

  const total = await col.countDocuments(filter)
  return NextResponse.json({ total })
}
