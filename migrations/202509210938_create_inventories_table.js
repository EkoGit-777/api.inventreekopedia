export async function up(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS inventories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price INT NOT NULL,
      quantity INT NOT NULL DEFAULT 0,
      category ENUM('electronics', 'furniture', 'clothing', 'food', 'other') NOT NULL DEFAULT 'other',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}