"use client"

import { useState, useEffect } from "react"

export default function Home() {
  const [comments, setComments] = useState([])
  const [content, setContent] = useState("")

  useEffect(() => {
    fetchComments()
  }, [])

  const fetchComments = async () => {
    const res = await fetch("/api/comments")
    const data = await res.json()
    setComments(data)
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!content.trim()) return

    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    })

    setContent("")
    fetchComments()
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          💬 Comment System
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Write your comment..."
            className="w-full border text-gray-900 border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            rows={3}
          />
          <button
            type="submit"
            className="mt-3 w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Post Comment
          </button>
        </form>

        {/* Comment List */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-500 text-center">
              No comments yet. Be the first!
            </p>
          ) : (
            comments.map(c => (
              <div
                key={c.id}
                className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50"
              >
                <p className="text-gray-700">{c.content}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
