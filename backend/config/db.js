// import mysql from "mysql2";

// export const connectDB = () => {
//   const connection = mysql.createConnection({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASS,
//     database: process.env.DB_NAME,
//   });

//   connection.connect((err) => {
//     if (err) {
//       console.error("Database connection failed:", err.message);
//     } else {
//       console.log("Connected to MySQL database");
//     }
//   });

//   return connection;
// };
// backend/config/db.js
import dotenv from "dotenv";
import pkg from "pg";
dotenv.config();
const { Pool } = pkg;

export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD || process.env.DB_PASS,
  port: process.env.DB_PORT,
});
