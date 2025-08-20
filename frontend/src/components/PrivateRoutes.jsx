import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateRoutes = () => {
    const token=localStorage.getItem('token')
    let verifyUser=false
    if(token){
        verifyUser=true
    }
  return (
        verifyUser?<Outlet/>:<Navigate to={'/'}/>//outlet part is the elements given in routes like <Routes/>,<Route/>
  )
}

export default PrivateRoutes