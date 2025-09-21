import pool from "../config/db.js";

export async function getAllInventories(page = 1, limit = 10) {
  const offset = (page - 1) * limit;

  const [rows] = await pool.query(
    "SELECT * FROM inventories ORDER BY created_at DESC LIMIT ? OFFSET ?",
    [limit, offset]
  );

  const [[{ count }]] = await pool.query(
    "SELECT COUNT(*) as count FROM inventories"
  );

  return {
    data: rows,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit)
    }
  };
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
  
  if (item.quantity <= 5) {
    notifyLowStock(item);
  }

  return getInventoryById(id);
}

export async function deleteInventory(id) {
  await pool.query("DELETE FROM inventories WHERE id = ?", [id]);
  return { message: "Inventory deleted successfully" };
}
