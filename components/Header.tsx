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
