export const formatZodError = (error) =>{
   const zod =  error.map((i)=>({field:i.path.join("."),message:i.message })) 
return zod 
}