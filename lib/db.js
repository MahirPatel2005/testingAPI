import clientPromise from './mongodb'

export async function getCompaniesCollection() {
  const client = await clientPromise
  const db = client.db('test')
  return db.collection('companies')
}
