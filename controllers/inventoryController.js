import {
  getAllInventories,
  getInventoryById,
  createInventory,
  updateInventory,
  deleteInventory
} from "../models/inventoryModel.js";

export async function getItems(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");

  const result = await getAllInventories(page, limit);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(result));
}

export async function getItem(req, res, id) {
  const item = await getInventoryById(id);
  if (!item) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Item not found" }));
    return;
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(item));
}

export async function createItem(req, res, data) {
  const newItem = await createInventory(data);
  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(JSON.stringify(newItem));
}

export async function editItem(req, res, id, data) {
  const updated = await updateInventory(id, data);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(updated));
}

export async function removeItem(req, res, id) {
  const result = await deleteInventory(id);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(result));
}
