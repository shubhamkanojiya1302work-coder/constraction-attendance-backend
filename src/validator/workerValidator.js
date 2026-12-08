// import z from zod (named import, curly braces!)
//
// export a const workerSchema = z.object with:
//   name:  a string (with custom messages for wrong type and missing),
//          trimmed, min 1, max 100
//   trade: same idea, max 50
//   phone: an optional string → trimmed → nullish
//          → refine: empty OR exactly 10 digits (/^\d{10}$/), message "phone must be exactly 10 digits"
//          → transform: blank becomes null
import {z} from "zod"
export const workerSchema = z.object({
                                                                                                                                                                                                                                                            
    name: z.string({invalid_type_error:"name must be text",required_error:"Name is an required field"}).trim().min(1,"name is required field")
    .max(100,"Name must be atmost 100 character"),
    trade: z.string({invalid_type_error:"trade must be text",required_error:"Trade is an required field"}).trim().min(1,"trade is required field")
    .max(50,"Trade must be atmost 50 character"),
    phone: z.string({}).trim().nullish()
    .refine((v)=> !v || /^\d{10}$/.test(v),{message:"phone must be exactly 10 digits"})
    .transform((v) => v || null)

})

export const formatZodError = (error) =>{
   const zod =  error.map((i)=>({field:i.path.join("."),message:i.message })) 
return zod 
}