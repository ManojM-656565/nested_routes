import React from 'react'
import { Link } from 'react-router-dom'
const NavBar = () => {
  return (
    <nav>
        <Link to="/dashboard">
             Dashboard
        </Link>
        {/* <Link to="/settings">
             Settings
        </Link> */}
    </nav>    
  )
}

export default NavBar