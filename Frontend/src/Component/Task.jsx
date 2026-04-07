import React, { useEffect, useState } from 'react'
import axios from "axios"

export default function Task() {

  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title:"", description:"" })
  const [editId, setEditId] = useState(null)

  const token = localStorage.getItem("token")

  const payload = token ? JSON.parse(atob(token.split(".")[1])) : null
  const isAdmin = payload?.role === "admin"

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5555/task", {
      headers: { authorization: token }
    })
    setTasks(res.data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSubmit = async () => {
    if(editId){
      await axios.put(`http://localhost:5555/task/update/${editId}`, form, {
        headers: { authorization: token }
      })
      setEditId(null)
    } else {
      await axios.post("http://localhost:5555/task/add", form, {
        headers: { authorization: token }
      })
    }

    setForm({ title:"", description:"" })
    fetchData()
  }

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5555/task/delete/${id}`, {
      headers: { authorization: token }
    })
    fetchData()
  }

  const handleEdit = (t) => {
    setForm({ title: t.title, description: t.description })
    setEditId(t._id)
  }

   
 
  
  return (
     <div className="container mt-4">
    <h2 className="text-center mb-4">Task Manager</h2>

    {isAdmin && (
      <div className="card p-3 mb-4 shadow">
        <div className="row g-2">
          <div className="col-md-4">
            <input 
              className="form-control"
              placeholder="Title"
              value={form.title}
              onChange={(e)=>setForm({...form,title:e.target.value})}
            />
          </div>

          <div className="col-md-4">
            <input 
              className="form-control"
              placeholder="Description"
              value={form.description}
              onChange={(e)=>setForm({...form,description:e.target.value})}
            />
          </div>

          <div className="col-md-4">
            <button className="btn btn-primary w-100" onClick={handleSubmit}>
              {editId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </div>
    )}

    <div className="row">
      {tasks.map(t => (
        <div className="col-md-4 mb-3" key={t._id}>
          <div className="card shadow-sm p-3 h-100">
            <h5>{t.title}</h5>
            <p>{t.description}</p>

            {isAdmin && (
              <div className="d-flex justify-content-between">
                <button className="btn btn-warning btn-sm" onClick={()=>handleEdit(t)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(t._id)}>Delete</button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>

  )
}