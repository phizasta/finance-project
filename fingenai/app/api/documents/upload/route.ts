import { NextRequest } from "next/server"
import { randomUUID } from "crypto"
import { documentStore } from "@/lib/store"

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const file = formData.get("file") as File | null

  if (!file) {
    return Response.json({ error: "No file provided" }, { status: 400 })
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  let text = ""

  if (file.name.endsWith(".pdf")) {
    const { PDFParse } = await import("pdf-parse")
    const parser = new PDFParse({ data: new Uint8Array(bytes) })
    const result = await parser.getText()
    text = result.text
  } else {
    text = buffer.toString("utf-8")
  }

  const id = randomUUID()
  documentStore.set(id, {
    id,
    name: file.name,
    text: text.slice(0, 100_000), // cap at 100k chars
    uploadedAt: new Date().toISOString(),
  })

  return Response.json({ id, name: file.name })
}
