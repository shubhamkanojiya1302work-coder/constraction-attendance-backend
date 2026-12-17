import "dotenv/config";
import bcrypt from "bcrypt";
import pool from "../src/config/db.js";

const phone = process.argv[2];
const pin = process.argv[3];

if (!phone || !pin) {
  console.log("Usage: node scripts/setPin.js <phone> <pin>");
  process.exit(1);
}

if (!/^\d{4}$/.test(pin)) {
  console.log("pin should be of 4 digits");
  process.exit(1);
}

const hash = await bcrypt.hash(pin, 10);

const result = await pool.query(
  `UPDATE user_main SET pin_hash = $1 WHERE user_phone = $2
    RETURNING id, user_name`,
  [hash, phone],
);

if (result.rows.length === 0) {
  console.log("No user with that phone");
} else {
  console.log(`${result.rows[0].user_name}: PIN set ✅`);
}

await pool.end();
