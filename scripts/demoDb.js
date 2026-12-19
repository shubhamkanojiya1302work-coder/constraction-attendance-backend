import "dotenv/config";
import pool from "../src/config/db.js";

const phone = process.argv[2];

const result = await pool.query(
    `SELECT id, user_name FROM user_main WHERE user_phone = $1
  `,[phone]
);

console.log(result.rows);

await pool.end();