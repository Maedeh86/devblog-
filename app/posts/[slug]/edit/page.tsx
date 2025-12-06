import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { EditPostForm } from '@/components/EditPostForm'

export default async function EditPostPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: post } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!post) {
    notFound()
  }

  if (post.user_id !== user.id) {
    redirect('/')
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Edit Post</h1>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-8">
          <EditPostForm
            postId={post.id}
            initialData={post}
          />
        </div>
      </div>
    </main>
  )
}
