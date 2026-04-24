import z, { email } from "zod";


export const Zuser=z.object({
  id:z.string().optional(),
  name:z.string().min(1),
  email:z.email(),
  password:z.string().min(5).max(12),
  role:z.string()

});

export type User =z.infer<typeof Zuser>