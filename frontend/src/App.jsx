import React from 'react'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Add from './components/Add'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/add' element={<Add/>}></Route>
      <Route path='/' element={<Home/>}></Route>
      </Routes>
    </div>
  )
}

export default App