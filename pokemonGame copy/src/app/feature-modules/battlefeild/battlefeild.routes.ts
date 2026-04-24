import { Router } from "express"; 

import { Route } from "../../routes/routes.types.js";
import { startBattle } from "./battlefeild.services.js";

const router:Router= Router();

router.post("/startBattle",async (req, res,next)=> {
try {
const { teamAId, teamBId } = req.body;

const result = await startBattle(teamAId, teamBId);

res.json(result);
} catch (err: any) {
res.status(400).json({ error: err.message });
}
});


export default new Route("/battle",router);


