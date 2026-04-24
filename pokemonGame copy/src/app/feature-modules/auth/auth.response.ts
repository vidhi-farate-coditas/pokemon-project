export const AuthResponses:Record<"USER_ALREDAY_EXISTS"|"INVALID_CREDENTIALS"|"INVALID_TOKEN",{statusCode:number,message:string}>={
  USER_ALREDAY_EXISTS:{
    statusCode:400,
    message:"user alreday exits "
  },
  INVALID_CREDENTIALS:{
    statusCode:500,
    message:"invalid credetials "

  },
  INVALID_TOKEN:{
    statusCode:401,
    message:"invalid token "
  }
}