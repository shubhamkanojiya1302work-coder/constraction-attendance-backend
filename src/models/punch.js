import pool from "../config/db.js";

export const createPunch = async ({ workerId, siteId, punchType })=>{
const dbQuery = await pool.query(
  `INSERT INTO punches(worker_id,site_id,punch_type) 
    VALUES ($1,$2,$3) 
    RETURNING id ,worker_id,site_id,punched_at,work_date,punch_type`,
  [workerId, siteId, punchType],
);
return dbQuery.rows[0];
}