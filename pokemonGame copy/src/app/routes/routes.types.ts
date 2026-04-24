import type { Router } from "express";

export class Route{
  private static registredRoutes:string[]=[];
  constructor(public path:string,
    public router:Router
  ){
    if(!path.startsWith("/"))throw "path should start with /";
    if(Route.registredRoutes.includes(path))throw "path already registered"

  }
}

export type Routes=Route[];
