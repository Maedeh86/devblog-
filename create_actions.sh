#!/bin/bash

# Auth actions
cat > lib/actions/auth.ts << 'EOF'
"use server"

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function signUp(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
      data: {
        full_name: formData.get('full_name') as string,
      }
    }
  }

  const { error } = await supabase.auth.signUp(data)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signIn(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/auth/login')
}
EOF

# Post actions
cat > lib/actions/posts.ts << 'EOF'
"use server"

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { slugify } from '@/lib/utils'

export async function createPost(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const image = formData.get('image') as File
  
  let imageUrl = null

  if (image && image.size > 0) {
    const fileName = `${Date.now()}-${image.name}`
    const { error: uploadError } = await supabase.storage
      .from('post-images')
      .upload(fileName, image)

    if (!uploadError) {
      const { data: { publicUrl } } = supabase.storage
        .from('post-images')
        .getPublicUrl(fileName)
      imageUrl = publicUrl
    }
  }

  const slug = slugify(title)

  const { error } = await supabase
    .from('posts')
    .insert({
      user_id: user.id,
      title,
      slug,
      content,
      image_url: imageUrl
    })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/')
  redirect(`/posts/${slug}`)
}

export async function updatePost(id: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const image = formData.get('image') as File
  
  let imageUrl = formData.get('existing_image_url') as string

  if (image && image.size > 0) {
    const fileName = `${Date.now()}-${image.name}`
    const { error: uploadError } = await supabase.storage
      .from('post-images')
      .upload(fileName, image)

    if (!uploadError) {
      const { data: { publicUrl } } = supabase.storage
        .from('post-images')
        .getPublicUrl(fileName)
      imageUrl = publicUrl
    }
  }

  const slug = slugify(title)

  const { error } = await supabase
    .from('posts')
    .update({
      title,
      slug,
      content,
      image_url: imageUrl
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/')
  revalidatePath(`/posts/${slug}`)
  redirect(`/posts/${slug}`)
}

export async function deletePost(id: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/')
  redirect('/')
}
EOF

# Comment actions
cat > lib/actions/comments.ts << 'EOF'
"use server"

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createComment(postId: string, content: string, parentId?: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('comments')
    .insert({
      post_id: postId,
      user_id: user.id,
      parent_id: parentId || null,
      content
    })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/posts/[slug]')
  return { success: true }
}

export async function deleteComment(id: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/posts/[slug]')
  return { success: true }
}
EOF

echo "✅ Action files created"
