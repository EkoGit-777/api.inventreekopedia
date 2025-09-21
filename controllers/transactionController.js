// controllers/transactionController.js
import pool from "../config/db.js";

export async function createTransaction(req, res) {
  try {
    const { product_id, quantity, type, customer_id } = req.body;

    if (!product_id || !quantity || !type || !customer_id) {
      return res.writeHead(400, { "Content-Type": "application/json" })
        .end(JSON.stringify({ error: "Missing required fields" }));
    }

    const [result] = await pool.query(
      "INSERT INTO transactions (product_id, quantity, type, customer_id) VALUES (?, ?, ?, ?)",
      [product_id, quantity, type, customer_id]
    );

    return res.writeHead(201, { "Content-Type": "application/json" })
      .end(JSON.stringify({ id: result.insertId, product_id, quantity, type, customer_id }));
  } catch (err) {
    console.error(err);
    return res.writeHead(500, { "Content-Type": "application/json" })
      .end(JSON.stringify({ error: "Failed to create transaction" }));
  }
}

export async function getTransactions(req, res) {
  try {
    const [rows] = await pool.query("SELECT * FROM transactions ORDER BY created_at DESC");
    return res.writeHead(200, { "Content-Type": "application/json" })
      .end(JSON.stringify(rows));
  } catch (err) {
    console.error(err);
    return res.writeHead(500, { "Content-Type": "application/json" })
      .end(JSON.stringify({ error: "Failed to fetch transactions" }));
  }
}
