import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"

export default function Signup() {

    const [form, setForm] = useState({ name: "", email: "", password: "" })
    const nav = useNavigate()

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const res = await axios.post("http://localhost:5555/user/signup", form)

        alert(res.data.msg)

        if (res.data.msg === "Signup successful") {
            nav("/login")
        }
    }

    return (
      <div className="container d-flex justify-content-center align-items-center vh-100">
    <form onSubmit={handleSubmit} className="card p-4 shadow w-100" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-3">Signup</h3>

      <input name="name" onChange={handleChange} placeholder="Name" className="form-control mb-3" />
      <input name="email" onChange={handleChange} placeholder="Email" className="form-control mb-3" />
      <input name="password" type="password" onChange={handleChange} placeholder="Password" className="form-control mb-3" />

      <button className="btn btn-success w-100">Signup</button>

      <p className="text-center mt-3">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  </div>
    )
}