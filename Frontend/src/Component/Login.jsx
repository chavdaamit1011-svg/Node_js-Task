import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"

export default function Login() {
 const [form, setForm] = useState({ email: "", password: "" })
  const nav = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await axios.post("http://localhost:5555/user/login", form)

    if (res.data.msg === "Login successful") {
      localStorage.setItem("token", res.data.token)
      alert("Login success")
      nav("/Task")
    }
  }

    
  return (
 <div className="container d-flex justify-content-center align-items-center vh-100">
      <form onSubmit={handleSubmit} className="card p-4 shadow w-100" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <input 
          name="email" 
          onChange={handleChange} 
          placeholder="Email"
          className="form-control mb-3"
        />

        <input 
          name="password" 
          onChange={handleChange} 
          placeholder="Password"
          type="password"
          className="form-control mb-3"
        />

        <button className="btn btn-primary w-100">Login</button>

        <p className="text-center mt-3">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
      </form>
    </div>
  )
}