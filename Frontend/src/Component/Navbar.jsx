import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {


    
    return (
       <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">TaskApp</Link>

        <div>
          <Link className="btn btn-outline-light me-2" to="/signup">Signup</Link>
          <Link className="btn btn-outline-light me-2" to="/login">Login</Link>
          <Link className="btn btn-warning" to="/Task">Task</Link>
        </div>

      </div>
    </nav>
    )
}
