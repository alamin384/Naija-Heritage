import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LogoutButton = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = async () => {
    await logout().catch(() => {})
    navigate('/login')
  }

  return (
    <button type="button" onClick={() => handleLogout()} className="px-5 py-2 bg-nh-error text-white rounded-2xl font-bold hover:bg-red-700 transition">
      Log out
    </button>
  )
}

export default LogoutButton
