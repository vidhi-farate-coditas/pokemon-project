import teamSevices from "./teams.services.js";
import { Router } from "express";
import { Route } from "../../routes/routes.types.js";


const router = Router();

router.get("/get-teams",async(req,res,next)=>{
  const result=teamSevices.getTeams();
  res.send(result);

});

router.post("/create-team",async(req,res,next)=>{
  const result=teamSevices.createTeam(req.body);
  res.send(result);
});

export default new Route("/teams",router);


