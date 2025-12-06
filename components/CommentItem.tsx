"use client"

import { formatDate } from '@/lib/utils'
import { deleteComment } from '@/lib/actions/comments'
import { CommentForm } from './CommentForm'
import { useState } from 'react'

interface Comment {
  id: string
  content: string
  created_at: string
  user_id: string
  parent_id: string | null
  users: {
    full_name: string | null
    email: string
  }
}

interface CommentItemProps {
  comment: Comment
  allComments: Comment[]
  postId: string
  currentUserId?: string
  depth: number
}

export function CommentItem({ comment, allComments, postId, currentUserId, depth }: CommentItemProps) {
  const [isReplying, setIsReplying] = useState(false)
  const replies = allComments.filter(c => c.parent_id === comment.id)
  const canDelete = currentUserId === comment.user_id

  async function handleDelete() {
    if (confirm('Are you sure you want to delete this comment?')) {
      await deleteComment(comment.id)
    }
  }

  return (
    <div className={`${depth > 0 ? 'ml-8 mt-4' : ''}`}>
      <div className="p-4 bg-slate-800/30 border border-purple-500/10 rounded-lg">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="font-semibold text-purple-400">
              {comment.users.full_name || comment.users.email}
            </span>
            <span className="text-gray-500 text-sm ml-2">
              {formatDate(comment.created_at)}
            </span>
          </div>
          {canDelete && (
            <button
              onClick={handleDelete}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Delete
            </button>
          )}
        </div>
        
        <p className="text-gray-300 whitespace-pre-wrap">{comment.content}</p>

        {currentUserId && depth < 5 && (
          <button
            onClick={() => setIsReplying(!isReplying)}
            className="mt-3 text-purple-400 hover:text-purple-300 text-sm font-medium"
          >
            {isReplying ? 'Cancel' : 'Reply'}
          </button>
        )}

        {isReplying && (
          <div className="mt-4">
            <CommentForm
              postId={postId}
              parentId={comment.id}
              onSuccess={() => setIsReplying(false)}
            />
          </div>
        )}
      </div>

      {replies.length > 0 && (
        <div className="mt-2">
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              allComments={allComments}
              postId={postId}
              currentUserId={currentUserId}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}
