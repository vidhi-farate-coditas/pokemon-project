import express from "express";
import { env } from "../validate.env.js";
import { connectToPG } from "./connections/pg.connections.js";
import { registerMiddleware } from "./routes/routes.js";




export const startServer=async()=>{
  try{
    const app = express();
    await connectToPG();
    registerMiddleware(app);
    
    app.listen(env.PORT,()=>{
      console.log(`server is running on port ${env.PORT}`);

    });
  }catch(error){
    console.log(error);
    process.nextTick(()=>process.exit(1));

  }

}