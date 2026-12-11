import pool from "../config/db.js";

export const findAllSites = async () => {
  const allSites = await pool.query(
    "SELECT id , site_name, site_location, is_active, created_at FROM sites WHERE is_active = TRUE ORDER BY site_name ",
  );
  return allSites.rows;
};

export const findSiteById = async (id) => {
  const siteById = await pool.query(
    "SELECT id , site_name, site_location, is_active, created_at FROM sites WHERE id =$1",
    [id],
  );
  return siteById.rows[0];
};

export const createSite = async ({ name, location }) => {
  const dbQuery = await pool.query(
    ` INSERT INTO sites (site_name,site_location)
      VALUES($1,$2)
      RETURNING id ,site_name, site_location, is_active, created_at
    `,
    [name, location],
  );
  return dbQuery.rows[0];
};

export const updateSite = async (id, { name, location }) => {
  const dbQuery = await pool.query(
    `UPDATE sites SET site_name = $1, site_location=$2 WHERE id = $3
    RETURNING id ,site_name, site_location, is_active, created_at`,
    [name, location, id],
  );
  return dbQuery.rows[0];
};

export const findActiveSiteByCode = async (accessCode) => {
  const dbQuery = await pool.query(
    `SELECT id , site_name, site_location, is_active, created_at FROM sites
WHERE  access_code =$1 AND is_active = TRUE`,
    [accessCode],
  );
  return dbQuery.rows[0];
};
