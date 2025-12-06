"use client"

import { deletePost } from '@/lib/actions/posts'

interface DeletePostButtonProps {
  postId: string
}

export function DeletePostButton({ postId }: DeletePostButtonProps) {
  async function handleDelete() {
    if (confirm('Are you sure you want to delete this post?')) {
      await deletePost(postId)
    }
  }

  return (
    <button
      onClick={handleDelete}
      type="button"
      className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
    >
      Delete
    </button>
  )
}
