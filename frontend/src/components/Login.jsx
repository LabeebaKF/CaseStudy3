import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


const Login = () => {
  return (
    <div style={{textAlign:"center",marginTop:"120px"}}>
        <h2 style={{color:"darkviolet",fontFamily:"unset"}}>LOGIN</h2>
        <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '35ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic"
      type='text' 
        label="Username" 
        variant="outlined" />
        <br />
      <TextField id="outlined-basic"
      type='password' 
        label="Password" 
        variant="outlined" />
      {/* <TextField id="filled-basic" label="Filled" variant="filled" />
      <TextField id="standard-basic" label="Standard" variant="standard" /> */}
    </Box><br />
    <Button variant="contained" style={{width:"275px",height:"50px",backgroundColor:"darkviolet",fontFamily:"unset"}}>LOGIN</Button>
    </div>
  )
}

export default Login