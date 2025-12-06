"use client"

import { useState } from 'react'

interface PostFormProps {
  action: (formData: FormData) => Promise<{ error?: string } | void>
  initialData?: {
    title: string
    content: string
    image_url: string | null
  }
  submitText: string
}

export function PostForm({ action, initialData, submitText }: PostFormProps) {
  const [error, setError] = useState<string | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image_url || null)

  async function handleSubmit(formData: FormData) {
    setError(null)
    const result = await action(formData)
    if (result?.error) {
      setError(result.error)
    }
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          required
          defaultValue={initialData?.title}
          className="w-full px-4 py-2 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium mb-2">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={10}
          defaultValue={initialData?.content}
          className="w-full px-4 py-2 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 resize-none"
        />
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium mb-2">
          Image (optional)
        </label>
        <input
          type="file"
          id="image"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full px-4 py-2 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white hover:file:bg-purple-700"
        />
        {imagePreview && (
          <div className="mt-4 relative h-48 w-full rounded-lg overflow-hidden">
            <img src={imagePreview} alt="Preview" className="object-cover w-full h-full" />
          </div>
        )}
        {initialData?.image_url && (
          <input type="hidden" name="existing_image_url" value={initialData.image_url} />
        )}
      </div>

      <button
        type="submit"
        className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition"
      >
        {submitText}
      </button>
    </form>
  )
}
