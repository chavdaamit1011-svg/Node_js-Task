import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Component/Login'
import Signup from './Component/signup'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Task from './Component/Task'


function App() {

  return (
    <BrowserRouter>

      <Navbar />
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Task" element={< Task />} />

      </Routes>


    </BrowserRouter>
  )
}

export default App
