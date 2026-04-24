import Router from "express";
import userServices from "./user.services.js";
import { Route } from "../../routes/routes.types.js";

const router=Router();

router.post("/create-user",async(req,res,next)=>{
  const result=await userServices.create(req.body);
  res.send(result);
});

router.get("/get-users",async(req,res,next)=>{
  const result=await userServices.getAll();
  res.send(result);
})

export default new Route("/users",router);