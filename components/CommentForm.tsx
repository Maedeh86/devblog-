"use client"

import { createComment } from '@/lib/actions/comments'
import { useState } from 'react'

interface CommentFormProps {
  postId: string
  parentId?: string
  onSuccess?: () => void
}

export function CommentForm({ postId, parentId, onSuccess }: CommentFormProps) {
  const [content, setContent] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const result = await createComment(postId, content, parentId)

    setIsSubmitting(false)

    if (result.error) {
      setError(result.error)
    } else {
      setContent('')
      onSuccess?.()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-200 text-sm">
          {error}
        </div>
      )}

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={parentId ? "Write a reply..." : "Write a comment..."}
        required
        rows={3}
        className="w-full px-4 py-2 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 resize-none text-sm"
      />

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 rounded-lg transition text-sm font-medium"
        >
          {isSubmitting ? 'Posting...' : (parentId ? 'Reply' : 'Add Comment')}
        </button>
        {parentId && onSuccess && (
          <button
            type="button"
            onClick={onSuccess}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition text-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
