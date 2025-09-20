import { NextResponse } from "next/server"

let comments = []
let id = 1

export async function GET() {
  return NextResponse.json(comments)
}

export async function POST(req) {
  const { content } = await req.json()
  if (!content || content.trim() === "") {
    return NextResponse.json({ error: "Content required" }, { status: 400 })
  }

  const comment = { id: id++, content }
  comments.unshift(comment)
  return NextResponse.json(comment)
}
