import mongoose from "mongoose";

const userschema=new mongoose.Schema({
    profilepic:{type:String},
    username:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    phoneNumber:{type:Number},
    resume:{type:String},
    higherdegree:{type:String},
    skills:[],
    experience:{type:String},
    currentrole:{type:String},
    currentcomp:{type:String},
    currentlocation:{type:String},
    noticeperiod:{type:Number},
    currentctc:{type:Number},
    expectedctc:{type:Number},
    isadmin:{type:Boolean,defaul:false},
    createAt:{type:Date,default:Date.now},
    updatedAt:{type:Date,default:Date.now}
})

const usermodel=mongoose.model("users",userschema);
export default usermodel