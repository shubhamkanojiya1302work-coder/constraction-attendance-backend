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

export const findTodaysPunc = async ({workerId,punchType}) =>{
  const dbQuery = await pool.query(`
    SELECT id, worker_id,site_id,punch_type,punched_at,work_date
    FROM punches
    WHERE worker_id = $1 AND punch_type = $2
    AND work_date = (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE
    `,[workerId,punchType]);
  return dbQuery.rows[0];
}