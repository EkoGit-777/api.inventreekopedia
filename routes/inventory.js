import {
  getItems,
  getItem,
  createItem,
  editItem,
  removeItem
} from "../controllers/inventoryController.js";

export function handleInventoryRoutes(req, res, parsedUrl) {
  // GET all inventories
  if (req.method === "GET" && parsedUrl.pathname === "/inventory") {
    return getItems(req, res);
  }

  // GET a single inventory by ID
  if (req.method === "GET" && parsedUrl.pathname.startsWith("/inventory/")) {
    const id = parsedUrl.pathname.split("/")[2];
    return getItem(req, res, id);
  }

  // CREATE new inventory
  if (req.method === "POST" && parsedUrl.pathname === "/inventory") {
    let body = "";
    req.on("data", chunk => (body += chunk.toString()));
    req.on("end", async () => {
      const data = JSON.parse(body || "{}");
      await createItem(req, res, data);
    });
    return;
  }

  // UPDATE inventory
  if (req.method === "PUT" && parsedUrl.pathname.startsWith("/inventory/")) {
    const id = parsedUrl.pathname.split("/")[2];
    let body = "";
    req.on("data", chunk => (body += chunk.toString()));
    req.on("end", async () => {
      const data = JSON.parse(body || "{}");
      await editItem(req, res, id, data);
    });
    return;
  }

  // DELETE inventory
  if (req.method === "DELETE" && parsedUrl.pathname.startsWith("/inventory/")) {
    const id = parsedUrl.pathname.split("/")[2];
    return removeItem(req, res, id);
  }

  // Default 404
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Not Found" }));
}
