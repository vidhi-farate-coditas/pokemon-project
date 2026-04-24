import { Router } from "express";
import { Route } from "../../routes/routes.types.js";
import { body } from "../../utilities/validate.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
import authServices from "./auth.services.js";
import { ZuserCreate, ZuserLogin } from "./auth.types.js";

const router = Router();


router.post("/register",body(ZuserCreate),async(req,res,next)=>{
  try{
  const result = await authServices.register(req.body);
  res.send(new ResponseHandler(result));
  }catch(e){
    throw e;
  }

  
}

);

router.post("/login",body(ZuserLogin),async(req,res,next)=>{
    try{
  const result = await authServices.login(req.body);
  res.send(new ResponseHandler(result));
  }catch(e){
    throw e;
  }
}
);

// router.post("/refresh",async(req,res,next)=>{
//   try{
//     const {token}=req.body;
//     const result=authServices.refresh(token);
//     res.send(new ResponseHandler(result));
//   }catch(e){
//     throw e;
//   }
// }
// );

export default new Route("/auth",router);


