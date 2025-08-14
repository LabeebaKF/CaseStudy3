const mongoose=require('mongoose')
const addSchema=new mongoose.Schema({
    title:String,
    description:String,
    status:String,
    imageUrl:String
})

module.exports=mongoose.model('products',addSchema)