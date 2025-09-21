import pool from "../config/db.js";

export async function transactionByMonth(req, res) {
  const { year } = req.query;
  const selectedYear = year || new Date().getFullYear();

  const [rows] = await pool.query(
    `
    SELECT 
      MONTH(t.created_at) AS month,
      SUM(i.price * t.quantity) AS total
    FROM transactions t
    JOIN inventories i ON t.product_id = i.id
    WHERE YEAR(t.created_at) = ?
    GROUP BY MONTH(t.created_at)
    ORDER BY month
    `,
    [selectedYear]
  );

  // Map result into { jan: 10000, feb: 20000, ... }
  const months = {
    jan: 0, feb: 0, mar: 0, apr: 0, may: 0, jun: 0,
    jul: 0, aug: 0, sep: 0, oct: 0, nov: 0, dec: 0
  };

  rows.forEach(row => {
    const monthNames = [
      "jan","feb","mar","apr","may","jun",
      "jul","aug","sep","oct","nov","dec"
    ];
    months[monthNames[row.month - 1]] = row.total || 0;
  });

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(months));
}

export async function transactionByCategory(req, res) {
  try {
    const { year } = req.query;
    if (!year) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Year parameter is required" }));
    }

    const [rows] = await pool.query(
      `
      SELECT i.category, SUM(t.quantity) as total
      FROM transactions t
      JOIN inventories i ON t.product_id = i.id
      WHERE YEAR(t.created_at) = ?
      GROUP BY i.category
      `,
      [year]
    );

    const result = {};
    rows.forEach(row => {
      result[row.category] = row.total;
    });

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result));
  } catch (error) {
    console.error(error);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Internal server error" }));
  }
}

export async function popularProduct(req, res) {
  try {
    const [rows] = await pool.query(
      `
      SELECT i.name, SUM(t.quantity) as total_sold
      FROM transactions t
      JOIN inventories i ON t.product_id = i.id
      WHERE t.type = 'sale' AND YEAR(t.created_at) = YEAR(CURDATE())
      GROUP BY i.id
      ORDER BY total_sold DESC
      LIMIT 10
      `
    );

    const result = rows.map(row => row.name);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result));
  } catch (error) {
    console.error(error);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Internal server error" }));
  }
}
