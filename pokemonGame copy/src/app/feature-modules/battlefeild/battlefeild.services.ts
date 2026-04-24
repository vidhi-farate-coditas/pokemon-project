
import { PokemonSchemas } from "../pokemon/pokemon.schemas.js"

 const calculatePower=(pokemons:any[])=>{
  let total=0;
  for(const p of pokemons){
    if(p.specialPower)total +=p.specialPower;
    else total+=1;

  }
  return total ;
 } 

export const startBattle =async(team1ID:string,team2ID:string)=>{
  const team1=PokemonSchemas.findByPk(team1ID);
  const team2=PokemonSchemas.findByPk(team2ID);


  if(!team1 || !team2)throw "one of the two teams is not found";

  const team1Power=calculatePower(team1 as any);
  const team2Power=calculatePower(team2 as any);

  let winner= "";

  if(team1Power>team2Power)winner="TEAM 1 WINS"
  else if(team1Power<team2Power)winner="TEAM 2 WINS "
  else winner="DRAW";


  const result={
    team1:{
      id:team1ID,
      power:team1Power
    },
    team2:{
         id:team2ID,
      power:team2Power

    },
    winner
  }

}