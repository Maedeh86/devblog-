import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import Image from 'next/image'

interface PostCardProps {
  post: {
    id: string
    title: string
    slug: string
    content: string
    image_url: string | null
    created_at: string
    users: {
      full_name: string | null
      email: string
    }
  }
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`}>
      <article className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg overflow-hidden hover:border-purple-500/50 transition group">
        {post.image_url && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.image_url}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition">
            {post.title}
          </h2>
          <p className="text-gray-400 mb-4 line-clamp-3">
            {post.content.substring(0, 150)}...
          </p>
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>{post.users.full_name || post.users.email}</span>
            <span>{formatDate(post.created_at)}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
