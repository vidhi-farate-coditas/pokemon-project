import { DataTypes, Model } from "sequelize"
import { sequelize} from "../../connections/pg.connections.js"


export class PokemonSchemas extends Model{
  declare id :string
  declare name:string
  declare createdBy:string
}

PokemonSchemas.init({
  id:{
    type:DataTypes.UUID,
    defaultValue:DataTypes.UUIDV4,
    primaryKey:true
  },
  name:{
    type:DataTypes.STRING,
    allowNull:false
},
 specialPower:{
  type:DataTypes.STRING,
  allowNull:false
 }
},
{
  sequelize,
  tableName:"pokemon",
  timestamps:false 
}
)