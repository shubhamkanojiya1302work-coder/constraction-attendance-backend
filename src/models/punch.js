import pool from "../config/db.js";

export const createPunch = async ({ workerId, siteId, punchType }) => {
  const dbQuery = await pool.query(
    `INSERT INTO punches(worker_id,site_id,punch_type) 
    VALUES ($1,$2,$3) 
    RETURNING id ,worker_id,site_id,punched_at,work_date,punch_type`,
    [workerId, siteId, punchType],
  );
  return dbQuery.rows[0];
};

export const findTodaysPunch = async ({ workerId, punchType }) => {
  const dbQuery = await pool.query(
    `
    SELECT id, worker_id,site_id,punch_type,punched_at,work_date
    FROM punches
    WHERE worker_id = $1 AND punch_type = $2
    AND work_date = (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE
    `,
    [workerId, punchType],
  );
  return dbQuery.rows[0];
};

// export async findPunchesByWorker(workerId)
//   SELECT the punch's id, punch_type, punched_at, work_date
//          AND the site's site_name
//   FROM punches (alias p) JOIN sites (alias s) ON the site's id = the punch's site_id
//   WHERE the punch's worker_id = $1
//   ORDER BY punched_at, newest first (DESC)
//   LIMIT 60   ← about a month of punches; enough for now
//   return ALL the rows

export const findPunchesByWorker = async (workerId) => {
  const dbQuery = await pool.query(
    `SELECT p.id, p.punch_type, p.punched_at, p.work_date, s.site_name
    FROM punches p
    JOIN sites s ON s.id = p.site_id
    WHERE p.worker_id = $1
    ORDER BY p.punched_at DESC
    LIMIT 60`,
    [workerId],
  );
  return dbQuery.rows;
};
