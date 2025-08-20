import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const Login = () => {
  const [form,setForm]=useState({
    email:'',
    password:''
  })
  const navigate=useNavigate()
  function loginValue(e){
    e.preventDefault()
    axios.post('http://localhost:5300/user/login',form)
    .then((res)=>{
      console.log('Form Submitted...',form)
      alert("Logged in successfully...")
      if(res.data.usertoken){//to write value to a local storage space
        localStorage.setItem('token',res.data.usertoken)
        navigate('/')
      }
    })
    .catch((err)=>{
      console.error(err)
      alert("Invalid credentials or server error...")
      navigate('/login')
    })
  }
  return (
    <div style={{textAlign:"center",marginTop:"120px"}}>
        <h2 style={{color:"darkviolet",fontFamily:"unset"}}>LOGIN</h2>
        <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '35ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField
      type='text' 
        label="Username" 
        variant="outlined"
        value={form.email} 
        onChange={(e)=>setForm({...form,email:e.target.value})} />
        <br />
      <TextField
      type='password' 
        label="Password" 
        variant="outlined" 
        value={form.password}
        onChange={(e)=>setForm({...form,password:e.target.value})}/>
    </Box><br />
    <Button variant="contained"  onClick={loginValue} style={{width:"275px",height:"50px",backgroundColor:"darkviolet",fontFamily:"unset"}}>LOGIN</Button>
    </div>
  )
}

export default Login