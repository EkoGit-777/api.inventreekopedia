import {
  getItems,
  getItem,
  createItem,
  editItem,
  removeItem
} from "../controllers/inventoryController.js";

import {
  getTransactions,
  createTransaction
} from "../controllers/transactionController.js";

import {
  transactionByMonth,
  transactionByCategory,
  popularProduct
} from "../controllers/dashboardController.js";

const routes = [
  {
    prefix: "/inventory",
    children: [
      { path: "/", method: "GET", callback: getItems },
      { path: "/:id", method: "GET", callback: getItem },
      { path: "/", method: "POST", callback: createItem },
      { path: "/:id", method: "PUT", callback: editItem },
      { path: "/:id", method: "DELETE", callback: removeItem },
    ]
  },
  {
    prefix: "/transactions",
    children: [
      { path: "/", method: "GET", callback: getTransactions },
      { path: "/", method: "POST", callback: createTransaction }
    ]
  },
  {
    prefix: "/dashboard",
    children: [
      { path: "/transactions-by-month", method: "GET", callback: transactionByMonth },
      { path: "/transactions-by-category", method: "GET", callback: transactionByCategory },
      { path: "/popular-products", method: "GET", callback: popularProduct }
    ]
  }
];

export default routes;
