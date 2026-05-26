import Anthropic from "@anthropic-ai/sdk"
import { NextRequest } from "next/server"
import { documentStore } from "@/lib/store"

const client = new Anthropic()

export async function POST(req: NextRequest) {
  const { docId, question, messages } = await req.json()

  const doc = documentStore.get(docId)
  if (!doc) {
    return Response.json({ error: "Document not found" }, { status: 404 })
  }

  const system = `You are FinGenAI, an expert financial research analyst. The user has uploaded a document for analysis. Answer questions about it precisely, citing specific figures or sections where relevant.

Document: "${doc.name}"
---
${doc.text}
---
Always note that your analysis is informational and not financial advice.`

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const s = client.messages.stream({
        model: "claude-sonnet-4-6",
        max_tokens: 2048,
        system,
        messages: messages ?? [{ role: "user", content: question }],
      })
      for await (const event of s) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(event.delta.text))
        }
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
