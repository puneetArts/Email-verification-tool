// backend/models/User.js
import { pool } from "../config/db.js";

export const findUserByEmail = async (email) => {
  const res = await pool.query("SELECT id, email, password_hash, created_at FROM users WHERE email = $1", [email]);
  return res.rows[0];
};

export const createUser = async (email, passwordHash) => {
  const res = await pool.query(
    "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at",
    [email, passwordHash]
  );
  return res.rows[0];
};
