import { pick } from "zod/mini";
import { Zuser } from "../users/user.types.js";


export const ZuserCreate = Zuser.omit({id:true});
export const ZuserLogin =Zuser.pick({email:true,password:true});
