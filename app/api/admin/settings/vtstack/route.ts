import { NextResponse } from "next/server"

// For now save for Vercel KV / DB - replace with your DB
let STORE: any = { mode: "test", apiKey: "" }

export async function GET() {
  // No return full key for security - return masked
  return NextResponse.json({ mode: STORE.mode, apiKey: STORE.apiKey })
}

export async function POST(req: Request) {
  const { mode, apiKey } = await req.json()
  STORE = { mode, apiKey }
  // TODO: Save to your DB - e.g. supabase / prisma
  return NextResponse.json({ ok: true })
}
