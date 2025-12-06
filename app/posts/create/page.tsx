import { CreatePostForm } from '@/components/CreatePostForm'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function CreatePostPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Create New Post</h1>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-8">
          <CreatePostForm />
        </div>
      </div>
    </main>
  )
}
