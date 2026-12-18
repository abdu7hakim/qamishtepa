import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from '../supabaseClient.js'

function AdminGuard({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (isMounted) {
        setSession(nextSession)
        setError('')
        setLoading(false)
      }
    })

    async function checkSession() {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) {
          throw sessionError
        }

        if (isMounted) {
          setSession(data.session)
        }
      } catch (sessionError) {
        if (isMounted) {
          setError(
            typeof sessionError?.message === 'string'
              ? sessionError.message
              : 'Sessiyani tekshirib bo‘lmadi.',
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    checkSession()
    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F9F6F0] p-5 text-sm text-[#76665e]">
        Tekshirilmoqda...
      </main>
    )
  }

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F9F6F0] p-5">
        <div className="max-w-md rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm text-red-700" role="alert">{error}</p>
          <Link className="mt-4 inline-block text-sm font-medium text-[#a83216]" to="/admin/login">
            Kirish sahifasiga qaytish
          </Link>
        </div>
      </main>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default AdminGuard
