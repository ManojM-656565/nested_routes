import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div>
    DashboardLayout
    <button>
        <Link to="overview" >Overview</Link>
    </button>
    <button>
        <Link to="reports">Reports</Link>
    </button>
    <button>
        <Link to="settings">Settings</Link>
    </button>
    <Outlet/>
    </div>
    
  )
}

export default DashboardLayout