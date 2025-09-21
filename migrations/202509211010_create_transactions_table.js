export async function up(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT NOT NULL,
      quantity INT NOT NULL,
      type ENUM('purchase', 'sale') NOT NULL,
      customer_id INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES inventories(id),
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    )
  `);
}