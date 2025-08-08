import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const SettingsLayout = () => {
  return (
    <div>SettingsLayout
    <button >
      <Link to='profile'>Profile</Link>
    </button>
    <button >
      <Link to='security'>Security</Link>
    </button>
    <Outlet />
    
    </div>

  )
}

export default SettingsLayout