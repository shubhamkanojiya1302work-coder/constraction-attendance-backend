import pool from "../config/db.js";

export const findAllSites = async () => {
  const allSites = await pool.query(
    "SELECT id , site_name, site_location, is_active, created_at FROM sites WHERE is_active = TRUE ORDER BY site_name "
  );
  return allSites.rows;
};

export const findSiteById = async (id) => {
    const siteById = await pool.query(
    'SELECT id , site_name, site_location, is_active, created_at FROM sites WHERE is_active = TRUE AND id =$1 ORDER BY site_name ',
    [id],
  );
  return siteById.rows[0];
}
