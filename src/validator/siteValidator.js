import {z} from "zod";

export const siteSchema = z.object({

    name: z.string({invalid_type_error:"site name must be text",required_error:"site name is an required field"})
    .trim().min(1,"site name is an required field").max(350,"site name must be atmost 350 character"),
    location: z.string({invalid_type_error:"location must be text",required_error:"locatioin is an require field"})
    .trim().min(1,"location is required").max(500,"location must be atmost 500 character")
})
