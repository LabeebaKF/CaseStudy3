import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import axiosInstance from '../axiosinterceptor';


const Add = () => {
    const [form,setForm]=useState({
        title:'',
        description:'',
        status:'',
        imageUrl:''
    })
    let location=useLocation()
    useEffect(()=>{
    if(location.state!=null){//to check state value null or not
      setForm({...form,
        title:location.state.product.title,
        description:location.state.product.description,
        status:location.state.product.status,
        imageUrl:location.state.product.imageUrl
      })
    }
  },[])
    const navigate=useNavigate()

    function submitValue(e){
        e.preventDefault()
        if(location.state!=null){
      axiosInstance.put('http://localhost:5300/route/update/'+location.state.product._id,form)
      .then((res)=>{
        alert("Updated successfully")
        // console.log('success')
        navigate('/')
      })
      .catch((err)=>{
        console.error(err)
      })
      }
      else{
        axiosInstance.post('http://localhost:5300/route/add',form)
        .then((response)=>{
            console.log('Form Submitted..',response.data)
            alert("Product added successfully")
                navigate('/')
            })
        .catch((err)=>{
            console.error(err)
            // navigate('/')
        })
    }
  }

  return (
    <div style={{textAlign:"center",marginTop:"70px"}}>
        <h2 style={{color:"darkviolet"}}>ADD PRODUCT</h2>
        <Box
      component="form"
      onSubmit={submitValue}
      sx={{ '& > :not(style)': { m: 1, width: '45ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField required 
      id="title" 
      label="Title" 
      value={form.title}
      onChange={(e)=>setForm({...form,title:e.target.value})}
      variant="outlined" /><br />

      <TextField required 
      id="description" 
      label="Description" 
      value={form.description}
      onChange={(e)=>setForm({...form,description:e.target.value})}
      variant="outlined" /><br />

      <TextField required
       id="status" 
       label="Status" 
       value={form.status}
       onChange={(e)=>setForm({...form,status:e.target.value})}
       variant="outlined" /><br />

      <TextField required
       id="imageUrl" 
       label="ImageUrl" 
       value={form.imageUrl}
       onChange={(e)=>setForm({...form,imageUrl:e.target.value})}
       variant="outlined" /><br /><br />
          <Button variant="contained" type='submit' style={{backgroundColor:"darkviolet",height:"50px"}}>ADD PRODUCT</Button>
    </Box>
    
    </div>
  )
}

export default Add