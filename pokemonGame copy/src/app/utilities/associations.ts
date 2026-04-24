import { PokemonSchemas } from "../feature-modules/pokemon/pokemon.schemas.js";
import { TeamSchemas } from "../feature-modules/teams/teams.schemas.js";
import { UserSchemas } from "../feature-modules/users/user.schems.js";

UserSchemas.belongsToMany(TeamSchemas,{through:"UserTeams"});
TeamSchemas.belongsToMany(UserSchemas,{through:"UserTeams"})

TeamSchemas.belongsToMany(PokemonSchemas,{through:"TeamPokemon"});
PokemonSchemas.belongsToMany(TeamSchemas,{through:"TeamPokemon"})

TeamSchemas.belongsTo(UserSchemas,{foreignKey:"createdBy"});
UserSchemas.hasMany(TeamSchemas,{foreignKey:"createdBy"})