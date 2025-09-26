var mongoose=require("mongoose")



var mybooks=new mongoose.Schema({
    title:String,
    price:Number,
    isActive:Boolean
})

module.exports= mongoose.model("books",mybooks)