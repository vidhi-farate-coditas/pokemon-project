import zod from "zod" ;

const envSchema=zod.object({
  PORT:zod.coerce.number({message:"port should be a number"}),
  DB_NAME:zod.string(),
  DB_USERNAME:zod.string(),
  DB_PASSWORD:zod.string(),
});

export const env =envSchema.parse(process.env);


