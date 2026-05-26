import { documentStore } from "@/lib/store"

export async function GET() {
  const docs = Array.from(documentStore.values()).map(({ id, name, uploadedAt }) => ({
    id,
    name,
    uploadedAt,
  }))
  return Response.json(docs)
}
