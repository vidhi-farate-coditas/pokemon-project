import { get } from "node:http";
import { UserSchemas } from "./user.schems.js";
import type { User } from "./user.types.js";


export const create =(user:Omit<User,"id">)=>UserSchemas.create(user);

export const findOne=(user:Partial<User>)=>UserSchemas.findOne({where:user});

export const getAll=()=>UserSchemas.findAll();

export default {
  create,findOne,getAll
}