import { de } from "zod/locales";
import { TeamSchemas } from "./teams.schemas.js";
import { Team } from "./teams.types.js";

export const createTeam=(team:Omit<Team,"id">)=>TeamSchemas.create(team);
  
export const getTeams=()=>TeamSchemas.findAll();

export default{createTeam,getTeams};