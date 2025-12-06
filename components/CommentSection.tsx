import { createClient } from '@/lib/supabase/server'
import { CommentItem } from './CommentItem'
import { CommentForm } from './CommentForm'

interface CommentSectionProps {
  postId: string
}

export async function CommentSection({ postId }: CommentSectionProps) {
  const supabase = await createClient()
  
  const { data: comments } = await supabase
    .from('comments')
    .select(`
      *,
      users (
        full_name,
        email
      )
    `)
    .eq('post_id', postId)
    .order('created_at', { ascending: true })

  const { data: { user } } = await supabase.auth.getUser()

  const topLevelComments = comments?.filter(c => !c.parent_id) || []

  return (
    <div className="mt-12 space-y-8">
      <h2 className="text-3xl font-bold">Comments</h2>

      {user && (
        <div className="p-6 bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg">
          <CommentForm postId={postId} />
        </div>
      )}

      <div className="space-y-4">
        {topLevelComments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            allComments={comments || []}
            postId={postId}
            currentUserId={user?.id}
            depth={0}
          />
        ))}
        {topLevelComments.length === 0 && (
          <p className="text-gray-400 text-center py-8">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  )
}
