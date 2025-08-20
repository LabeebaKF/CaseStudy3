import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';


const Home = () => {
    // const cards=[
    // {
    //     title:"MAMA EARTH",
    //     description:"Mamaearth offers skin, hair, and baby care products made with natural, toxin-free ingredients.Their range is dermatologically tested and safe for everyday use.They focus on eco-friendly practices to promote a healthier planet and lifestyle.",
    //     status:"Available",
    //     imageUrl:"https://5.imimg.com/data5/SELLER/Default/2020/10/GF/LI/YN/25283714/mamaearth-entire-range-available-at-attractive-price-500x500.jpg" 
    // },
    // {
    //     title:"HIMALAYA",
    //     description:"Himalaya products are herbal and wellness items made using natural ingredients, inspired by Ayurveda. They include skincare, haircare, personal care, and health supplements designed to promote a healthy, natural lifestyle.",
    //     status:"Available",
    //     imageUrl:"https://images.squarespace-cdn.com/content/v1/64129f477e53173c1e7eccc2/44987b4a-2213-444d-8007-24eae34f4d47/2004.png" 
    // },
    // {
    //     title:"YARDLEY",
    //     description:"Yardley is known for its classic English fragrances and premium personal care products.They feature timeless floral scents and gentle formulations for everyday use.With elegant packaging, Yardley blends tradition with a touch of luxury.",
    //     status:"Not Available",
    //     imageUrl:"data:image/jpeg;base64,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" 
    // }]
    const [products,setProducts]=useState([]);
    const token=localStorage.getItem('token')

    useEffect(()=>{
        axios.get("http://localhost:5300/route/")
        .then((response)=>{ 
            setProducts(response.data)  
        })
        .catch((err)=>{
            console.error(err)
        })
    },[])
    let navigate=useNavigate()
  let updateProduct=(product)=>{
    navigate('/add',{state:{product}})
  }

  let deleteProduct=(id)=>{
  console.log(id)
  axiosInstance.delete('http://localhost:5300/route/delete/'+id)
  .then((res)=>{
    alert("Deleted successfully...")
    window.location.reload()
  })
  .catch((err)=>{
      console.error(err)
  })
  }

    return (
    <div style={{marginTop:"90px",display:"flex",flexWrap:"wrap",gap:"48px",margin:"45px"}}>
        {products.map((product)=>(
        <Card sx={{ maxWidth: 380 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={product.imageUrl}
        title={product.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div" sx={{textAlign:"center"}}>
          {product.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {product.description}
        </Typography><br />
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>
            {product.status}
        </Typography>
      </CardContent>
      <CardActions>
        {token&&(
          <div>
            <Button size="small" onClick={()=>{updateProduct(product)}}>Update</Button>
            <Button size="small" onClick={()=>{deleteProduct(product._id)}}>Delete</Button>
          </div>
        )}
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
        ))}

    </div>
  )
}

export default Home




