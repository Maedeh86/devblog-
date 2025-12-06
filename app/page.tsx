import { createClient } from '@/lib/supabase/server'
import { PostCard } from '@/components/PostCard'
import { SearchBar } from '@/components/SearchBar'

export const dynamic = 'force-dynamic'

export default async function Home({
  searchParams,
}: {
  searchParams: { search?: string }
}) {
  const supabase = await createClient()
  
  let query = supabase
    .from('posts')
    .select(`
      *,
      users:user_id (
        id,
        email,
        full_name
      )
    `)
    .order('created_at', { ascending: false })

  if (searchParams.search) {
    query = query.ilike('title', `%${searchParams.search}%`)
  }

  const { data: posts } = await query

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Welcome to DevBlog
          </h1>
          <p className="text-xl text-gray-300">
            Share your thoughts with the developer community
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <SearchBar />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts?.map((post: any) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {posts?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              {searchParams.search
                ? 'No posts found matching your search'
                : 'No posts yet. Create the first one!'}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
