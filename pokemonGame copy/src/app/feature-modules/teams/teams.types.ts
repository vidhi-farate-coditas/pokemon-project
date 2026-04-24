import { z } from "zod";
export const Team=z.object({
  id:z.string().optional(),
  name:z.string().min(1),
  createdBy:z.string()
})

export type Team = z.infer<typeof Team>