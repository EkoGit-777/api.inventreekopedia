import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "inventreekopedia",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  port: 3307
});

export default pool;