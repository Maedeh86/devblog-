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
