import {z} from 'zod';

export const checkInSchema = z.object({
 workerId: z.number({invalid_type_error: "id should be integer" ,required_error:"workerId is required" }).int().positive(),
 accessCode: z.string({invalid_type_error: "accessCode should be string" ,required_error:"accessId is required"}).trim()
 .regex(/^\d{4}$/,"access code must be 4 digits")
}

)


