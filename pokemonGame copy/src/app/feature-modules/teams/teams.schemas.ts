import { DataTypes, Model } from "sequelize"
import { sequelize} from "../../connections/pg.connections.js"


export class TeamSchemas extends Model{
  declare id :string
  declare name:string
  declare createdBy:string
}

TeamSchemas.init({
  id:{
    type:DataTypes.UUID,
    defaultValue:DataTypes.UUIDV4,
    primaryKey:true
  },
  name:{
    type:DataTypes.STRING,
    allowNull:false
},
 createdBy:{
  type:DataTypes.UUID,
  allowNull:false
 }
},
{
  sequelize,
  tableName:"teams",
  timestamps:false 
}
)