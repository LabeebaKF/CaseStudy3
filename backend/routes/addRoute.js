const express=require('express')
const router=express.Router()
const addModels= require('../models/addModels')

router.use(express.json())
router.get('/', async(req,res)=>{
    const product=await addModels.find()
    res.json(product)
})

router.post('/add',async(req,res)=>{
    const newProduct=new addModels(req.body)
    await newProduct.save()
    res.json(newProduct)
})

router.put('/update/:id',async(req,res)=>{
    try{
    const updateProduct=await addModels.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
res.json(updateProduct)
}
catch(err){
    console.log(err)
    res.status(401).send('cant be updated')
}
   
})

router.delete('/delete/:id',async(req,res)=>{
    await addModels.findByIdAndDelete(req.params.id)
    res.send("product deleted successfully")
})

module.exports=router;