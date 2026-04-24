
import { hashPassword } from "../../utilities/hash-password.js";
import userRepo from "./user.repo.js";
import { UserResponses } from "./user.responses.js";
import type { User } from "./user.types.js";


export const create =async(user:Omit<User,"id">)=>{
try{ 
  user.password = await hashPassword(user.password);
  await userRepo.create(user);

  
  return UserResponses.USER_CREATED;
}catch(e){

throw UserResponses.USER_CREATION_FAILED;
}
} 

export const findOne =async(user:Partial<User>)=>userRepo.findOne(user);

export const getAll=async()=>userRepo.getAll();


export default{create,findOne,getAll};