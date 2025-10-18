import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('tt_token') || '')
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tt_user') || 'null') } catch { return null }
  })

  useEffect(() => { token ? localStorage.setItem('tt_token', token) : localStorage.removeItem('tt_token') }, [token])
  useEffect(() => { user ? localStorage.setItem('tt_user', JSON.stringify(user)) : localStorage.removeItem('tt_user') }, [user])

  const value = useMemo(() => ({ token, setToken, user, setUser, logout: () => { setToken(''); setUser(null) } }), [token, user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }


