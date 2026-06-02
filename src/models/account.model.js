const mongoose=require("mongoose");




const accountScheama = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:[ture , "Accuont must be associated with a user"],
        index:ture
    },
    status:{
        enum:{
            values:["ACTIVE","FROZEN","CLOSED"],
            message:"Status can be either ACTIVE , FROZEN or CLOSED"
        }
    },
    currency:{
        type:String,
        required:[true, "Currency is required for creating an account"],
        default:"INR",
    }
},
{
    timestamps:ture
})


accountScheama.index({user:1,status:1})

const accountModel=mongoose.model("account", accountSchema)



module.exports=accountModel