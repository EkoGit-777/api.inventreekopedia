// models/inventoryModel.js
import pool from "../config/db.js";

export async function getAllInventories() {
  const [rows] = await pool.query("SELECT * FROM inventories ORDER BY created_at DESC");
  return rows;
}

export async function getInventoryById(id) {
  const [rows] = await pool.query("SELECT * FROM inventories WHERE id = ?", [id]);
  return rows[0];
}

export async function createInventory({ name, price, quantity, category }) {
  const [result] = await pool.query(
    "INSERT INTO inventories (name, price, quantity, category) VALUES (?, ?, ?, ?)",
    [name, price, quantity, category]
  );
  return { id: result.insertId, name, price, quantity, category };
}

export async function updateInventory(id, { name, price, quantity, category }) {
  await pool.query(
    "UPDATE inventories SET name = ?, price = ?, quantity = ?, category = ? WHERE id = ?",
    [name, price, quantity, category, id]
  );
  return getInventoryById(id);
}

export async function deleteInventory(id) {
  await pool.query("DELETE FROM inventories WHERE id = ?", [id]);
  return { message: "Inventory deleted successfully" };
}
