
import mongoose ,{Schema} from "mongoose";

const messageSchema=new Schema({
    content:{
    type:String,
    required:true,
    minLenght:[3,"message minimum length must be only 2"]
    },
    recieverId:{
        type:Schema.Types.ObjectId,
        ref:"user",
        required:true,
    }
},{
    timestamps:true
})

export const Message=mongoose.models.Message || mongoose.model("message",messageSchema)