import routeGroups from "./routes/routes.js";

function flattenRoutes(groups) {
  const result = [];
  for (const group of groups) {
    if (group.prefix && group.children) {
      for (const child of group.children) {
        result.push({
          path: (group.prefix + child.path).replace(/\/+$/, "") || "/",
          method: child.method,
          callback: child.callback
        });
      }
    } else {
      result.push(group); // standalone routes
    }
  }
  return result;
}

const routes = flattenRoutes(routeGroups);

export function handleRequest(req, res, parsedUrl) {
  const method = req.method;

  req.query = parsedUrl.query || {};

  for (const route of routes) {
    const pathname = parsedUrl.pathname.replace(/\/+$/, "") || "/";
    const routeParts = route.path.split("/").filter(Boolean);
    const urlParts = pathname.split("/").filter(Boolean);

    if (route.method === method && routeParts.length === urlParts.length) {
      const params = {};

      const matched = routeParts.every((part, i) => {
        if (part.startsWith(":")) {
          params[part.slice(1)] = urlParts[i];
          return true;
        }
        return part === urlParts[i];
      });

      if (matched) {
        if (["POST", "PUT"].includes(method)) {
          let body = "";
          req.on("data", chunk => (body += chunk.toString()));
          req.on("end", async () => {
            req.body = body ? JSON.parse(body) : {};
            await route.callback(req, res, params, req.body);
          });
        } else {
          route.callback(req, res, params);
        }
        return;
      }
    }
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Not Found" }));
}
