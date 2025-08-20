import React from 'react'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Add from './components/Add'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import PrivateRoutes from './components/PrivateRoutes'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
      <Route path='/login' element={<Login/>}></Route>
      <Route element={<PrivateRoutes/>}>
        <Route path='/add' element={<Add/>}></Route>
      </Route>
      <Route path='/' element={<Home/>}></Route>
      </Routes>
    </div>
  )
}

export default App