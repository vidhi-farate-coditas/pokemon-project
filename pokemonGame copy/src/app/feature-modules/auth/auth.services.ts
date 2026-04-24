import { compare } from "bcryptjs"
import { generateAcessToken, generateRefreshToken, verifyToken } from "../../utilities/tokens.js";

import { AuthResponses } from "./auth.response.js";
import type { User } from "../users/user.types.js";
import userServices from "../users/user.services.js";


export const register = async (user: Omit<User, "id">) => {
  try {
    const userExists = await userServices.findOne({email:user.email});
    if (userExists) throw AuthResponses.USER_ALREDAY_EXISTS;

    await userServices.create(user);
    console.log("user registered");
    return "USER CREATED"
  } catch (e) {
    throw e;
  }
}

export const login = async (credentials: Pick<User, "email" | "password">) => {
  try {
    const user = await userServices.findOne({email:credentials.email});
    if (!user) throw AuthResponses.INVALID_CREDENTIALS;
console.log(user.password, credentials.password)
    const didMatch = await compare(credentials.password, user.password);
    console.log(didMatch)
    if (!didMatch) throw AuthResponses.INVALID_CREDENTIALS;

    const acessToken=generateAcessToken(credentials.email);
    const refreshToken=generateRefreshToken(credentials.email);

    const {password,...userWithoutPassword}=user.toJSON();


    console.log("user logged in ");

    return {userWithoutPassword,acessToken,refreshToken};



  } catch (e) {
    throw e;
  }

}

// const refresh=(token:string)=>{
//   try{
//     const decoded=verifyToken(token);
//     if(!decoded) throw AuthResponses.INVALID_TOKEN;

//     const acessToken=generateAcessToken(decoded.email);
//     const refreshToken=generateRefreshToken(decoded.email);

//     return {acessToken,refreshToken};

//   }catch(e){
//     throw e;
//   }
// } ;

export default {register,login}