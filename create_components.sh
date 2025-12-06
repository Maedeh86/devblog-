#!/bin/bash

# Header
cat > components/Header.tsx << 'EOF'
"use client"

import Link from 'next/link'
import { signOut } from '@/lib/actions/auth'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'

export function Header() {
  const [user, setUser] = useState<User | null>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <header className="bg-slate-900/50 backdrop-blur-lg border-b border-purple-500/20">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          DevBlog
        </Link>
        
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link href="/posts/create" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition">
                Create Post
              </Link>
              <span className="text-gray-300">{user.email}</span>
              <form action={signOut}>
                <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="px-4 py-2 hover:text-purple-400 transition">
                Login
              </Link>
              <Link href="/auth/register" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
EOF

# SearchBar
cat > components/SearchBar.tsx << 'EOF'
"use client"

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search) {
        router.push(`/?search=${search}`)
      } else {
        router.push('/')
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [search, router])

  return (
    <div className="relative">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search posts..."
        className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition"
      />
      {search && (
        <button
          onClick={() => setSearch('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
        >
          ✕
        </button>
      )}
    </div>
  )
}
EOF

# PostCard
cat > components/PostCard.tsx << 'EOF'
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
EOF

echo "✅ Basic components created"
