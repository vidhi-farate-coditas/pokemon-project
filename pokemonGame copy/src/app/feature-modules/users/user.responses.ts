export const UserResponses:Record<"USER_CREATED"|"USER_CREATION_FAILED",{statusCode:number,message:string}>={
  "USER_CREATED":{
    statusCode:200,
    message:"user created successfully"
  },
    "USER_CREATION_FAILED":{
    statusCode:500,
    message:"user creation failed "
  }
}