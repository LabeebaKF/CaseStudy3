import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const token=localStorage.getItem('token')
  const navigate=useNavigate()
  function removeToken(){
    localStorage.removeItem('token')
    navigate("/")
  }
  return (
    <div>
        <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" style={{backgroundColor:'violet',color:"purple"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1,fontFamily:"fantasy" }}>
            MyProductStore
          </Typography>
          {token&&(
            <Link to="/add"><Button style={{color:"purple",fontSize:"17px",fontFamily:"unset"}}>Add Product</Button></Link>
          )}
          {!token&&(
            <Link to='/login'><Button style={{color:"purple",fontFamily:"unset",fontSize:"17px"}}>Login</Button></Link>
          )}
          {token&&(
            <Button onClick={removeToken} style={{color:"purple",fontFamily:"unset",fontSize:"17px"}}>Logout</Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Navbar