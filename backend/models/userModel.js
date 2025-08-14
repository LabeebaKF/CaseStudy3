const mongoose=require('mongoose')
const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    phoneno:Number
})
module.exports=mongoose.model('userdetails',userSchema)
