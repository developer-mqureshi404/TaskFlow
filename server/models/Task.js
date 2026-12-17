import mongoose from 'mongoose';
const schema = new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:120},description:{type:String,trim:true,maxlength:1000,default:''},priority:{type:String,enum:['Low','Medium','High'],default:'Medium'},status:{type:String,enum:['Pending','In progress','Completed'],default:'Pending'},dueDate:{type:Date,default:null}},{timestamps:true});
export default mongoose.model('Task',schema);
