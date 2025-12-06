import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatDate } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { DeletePostButton } from '@/components/DeletePostButton'
import { CommentSection } from '@/components/CommentSection'

export const dynamic = 'force-dynamic'

export default async function PostPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient()
  
  const { data: post } = await supabase
    .from('posts')
    .select(`
      *,
      users:user_id (
        id,
        email,
        full_name
      )
    `)
    .eq('slug', params.slug)
    .single()

  if (!post) {
    notFound()
  }

  const { data: { user } } = await supabase.auth.getUser()
  const isAuthor = user?.id === post.user_id

  return (
    <main className="min-h-screen">
      <article className="max-w-4xl mx-auto px-4 py-12">
        {post.image_url && (
          <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8">
            <Image
              src={post.image_url}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <h1 className="text-5xl font-bold mb-4">{post.title}</h1>

        <div className="flex items-center justify-between mb-8 text-gray-400">
          <div>
            <span className="font-semibold text-purple-400">
              {post.users.full_name || post.users.email}
            </span>
            <span className="mx-2">•</span>
            <span>{formatDate(post.created_at)}</span>
          </div>

          {isAuthor && (
            <div className="flex gap-4">
              <Link
                href={`/posts/${post.slug}/edit`}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
              >
                Edit
              </Link>
              <DeletePostButton postId={post.id} />
            </div>
          )}
        </div>

        <div className="prose prose-invert prose-purple max-w-none">
          <div className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
        </div>

        <CommentSection postId={post.id} />
      </article>
    </main>
  )
}
