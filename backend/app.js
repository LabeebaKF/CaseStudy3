const express=require('express')
const app=express();
require('dotenv').config()
const port=process.env.port
const cors=require('cors')
const jwt=require('jsonwebtoken')

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

const addRoute= require('./routes/addRoute')
const userRoute=require('./routes/userRoute')
const addmodels=require('./models/addModels')
const usermodels=require('./models/userModel')
const connectDB=require('./connection')
connectDB();
app.use('/route',addRoute)
app.use('/user',userRoute)


app.listen(port,()=>{
    console.log(`app listening at ${port}`)
})
