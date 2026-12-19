// import pool (default import, remember .js)
//
// export const findUserForLogin = async (phone) => {
//   query: SELECT the 5 columns above
//          FROM user_main
//          WHERE user_phone = $1        ← parameterized!
//   return ONE user or undefined        ← rows[0] or rows? think about it 🙂
// }
//
// ⚠️ the ONLY function in the app that selects pin_hash
//    → the controller must NEVER put it in a response or a log

import pool from "../config/db.js";

export const findUserForLogin = async (phone) => {
    const dbQuery = await pool.query(`SELECT  id, user_name,user_role, is_active,pin_hash
        FROM user_main
        WHERE user_phone = $1`,[phone]);
    return dbQuery.rows[0];
}