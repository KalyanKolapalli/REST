
var mongoose=require("mongoose")


async function DataBase(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("connected to server");
        

    }catch(errror){
        console.log("error",errror);
        
    }


}

module.exports=DataBase





