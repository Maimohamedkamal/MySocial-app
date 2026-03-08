
'use client'
import { signOut } from 'next-auth/react'
import React from 'react'

export default function SignOut() {
  function logOut() {
    signOut({
      callbackUrl: '/login'
    })
  }

  return (
    <div>
      <button 
        onClick={logOut} 
        className="bg-blue-600 text-white px-1 py-1 rounded hover:bg-blue-700 transition"
      >
        Sign Out
      </button>
    </div>
  )
}