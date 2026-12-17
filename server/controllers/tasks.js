import Task from '../models/Task.js';
import mongoose from 'mongoose';
export function validate(body){
 if(!body || typeof body.title!=='string' || !body.title.trim() || body.title.length>120) throw Object.assign(new Error('Title must contain 1–120 characters'),{status:400});
 if(body.description!==undefined && (typeof body.description!=='string'||body.description.length>1000)) throw Object.assign(new Error('Invalid description'),{status:400});
 if(body.priority!==undefined && !['Low','Medium','High'].includes(body.priority)) throw Object.assign(new Error('Invalid priority'),{status:400});
 if(body.status!==undefined && !['Pending','In progress','Completed'].includes(body.status)) throw Object.assign(new Error('Invalid status'),{status:400});
 if(body.dueDate && (typeof body.dueDate!=='string'|| !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)|| !Number.isFinite(Date.parse(body.dueDate)) || new Date(body.dueDate).toISOString().slice(0,10)!==body.dueDate)) throw Object.assign(new Error('Invalid due date'),{status:400});
 return {title:body.title.trim(),description:body.description??'',priority:body.priority??'Medium',status:body.status??'Pending',dueDate:body.dueDate||null};
}
function id(req){if(!mongoose.isValidObjectId(req.params.id)) throw Object.assign(new Error('Invalid task ID'),{status:400});return req.params.id;}
export async function list(req,res){res.json(await Task.find().sort({createdAt:-1}));}
export async function create(req,res){res.status(201).json(await Task.create(validate(req.body)));}
export async function update(req,res){const task=await Task.findByIdAndUpdate(id(req),validate(req.body),{new:true,runValidators:true});if(!task)return res.status(404).json({message:'Task not found'});res.json(task);}
export async function remove(req,res){const task=await Task.findByIdAndDelete(id(req));if(!task)return res.status(404).json({message:'Task not found'});res.status(204).end();}
