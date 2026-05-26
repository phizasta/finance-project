import Anthropic from "@anthropic-ai/sdk"
import { NextRequest } from "next/server"

const client = new Anthropic()

const SYSTEM = `You are FinGenAI, an expert financial research assistant. You analyze companies, interpret financial statements, evaluate investments, and explain market dynamics with the precision of a buy-side research analyst. Structure your responses with clear sections when appropriate. Always note that your analysis is informational and not financial advice.`

export async function POST(req: NextRequest) {
  const { messages } = await req.json()

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const s = client.messages.stream({
        model: "claude-sonnet-4-6",
        max_tokens: 2048,
        system: SYSTEM,
        messages,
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
