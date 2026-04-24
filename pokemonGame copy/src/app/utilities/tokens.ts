import  jwt from "jsonwebtoken";
import fs from "fs";



export const generateAcessToken=(payload:string)=>{
  const token = jwt.sign({payload},
    fs.readFileSync("private.key"),
    {
      algorithm:"RS256",
      expiresIn:"15m"
  });
}

export const generateRefreshToken=(payload:string)=>{
  const token = jwt.sign({payload},
    fs.readFileSync("private.key"),
    {
      algorithm:"RS256",
      expiresIn:"1d"
  });
}


export const verifyToken=(token:string)=>{
  jwt.verify(token,
    fs.readFileSync("public.key"),
  ) as jwt.JwtPayload
}

export default {
  verifyToken,generateAcessToken,generateRefreshToken
}