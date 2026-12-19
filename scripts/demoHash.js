import bcrypt from "bcrypt";
const pin = process.argv[2];
            
const hash =  await bcrypt.hash(pin,10);

console.log("PIN: ",pin);
const right = await bcrypt.compare(pin, hash);      // the same PIN
const wrong = await bcrypt.compare("9999", hash);   // a different PIN

console.log("Correct PIN matches?", right);
console.log("Wrong PIN matches?  ", wrong);

console.log("HASH: ", hash);

// ── SETUP ──────────────────────────────────────
// import "dotenv/config"                         (like demoDb, line 1)
// import bcrypt                                  (like demoHash, line 1)
// import pool                                    (like demoDb, line 2)

// ── STEP 1: RECEIVE ────────────────────────────
// phone = argv position 2
// pin   = argv position 3
// if phone OR pin is missing → console.log("Usage: node scripts/setPin.js <phone> <pin>") → process.exit(1)
// if pin is NOT exactly 4 digits (regex /^\d{4}$/ with .test) → console.log a message → process.exit(1)

// ── STEP 2: HASH ───────────────────────────────
// hash = await bcrypt.hash(pin, 10)              (exactly like demoHash)

// ── STEP 3: SAVE ───────────────────────────────
// result = await pool.query(
//   UPDATE user_main SET pin_hash = $1 WHERE user_phone = $2 RETURNING id, user_name
//   values: [hash, phone]
// )
// (like demoDb, but UPDATE instead of SELECT)

// ── STEP 4: REPORT + FINISH ────────────────────
// if result.rows.length === 0 → console.log("No user with that phone")
// else → console.log(`${result.rows[0].user_name}: PIN set ✅`)
//        ⚠️ never print the pin or the hash
// await pool.end()