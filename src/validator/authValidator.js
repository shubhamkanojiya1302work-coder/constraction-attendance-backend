import { z } from "zod"

export const  loginSchema = z.object({
    phone: z.string({invalid_type_error:"phone should be string", required_error:"phone is an required field"})
    .trim().regex(/^\d{10}$/,"phone must be 10 digits"),
    pin: z.string({invalid_type_error:"pin should be string", required_error:"pin is an required field"})
    .trim().regex(/^\d{4}$/,"pin must be 4 digits")
    })