 import {workerSchema} from "./workerValidator.js"
const result = workerSchema.safeParse({ name: "Ravi", trade: "Mason", phone: "  " } );;
console.log(result.success ? result.data : result.error.issues);