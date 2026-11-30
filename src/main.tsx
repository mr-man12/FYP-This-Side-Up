// @ts-ignore
import "./style.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";

import { Route as rootRoute } from "./routes/__root";
import { Route as IndexRoute } from "./routes/index";
import { Route as CartRoute } from "./routes/cart";
import { Route as LoginRoute } from "./routes/login";
import { Route as RegisterRoute } from "./routes/register";
import { Route as ProductsIndexRoute } from "./routes/products.index";
import { Route as ProductsIdRoute } from "./routes/products.$id";
import { Route as DashboardRoute } from "./routes/dashboard";

const routeTree = rootRoute.addChildren([
  IndexRoute.update({ id: "/", path: "/", getParentRoute: () => rootRoute }),
  CartRoute.update({ id: "/cart", path: "/cart", getParentRoute: () => rootRoute }),
  LoginRoute.update({ id: "/login", path: "/login", getParentRoute: () => rootRoute }),
  RegisterRoute.update({ id: "/register", path: "/register", getParentRoute: () => rootRoute }),
  ProductsIndexRoute.update({ id: "/products/", path: "/products", getParentRoute: () => rootRoute }),
  ProductsIdRoute.update({ id: "/products/$id", path: "/products/$id", getParentRoute: () => rootRoute }),
  DashboardRoute.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => rootRoute,
}),
]);

const router = createRouter({
  routeTree,
  scrollRestoration: true,
  defaultPreloadStaleTime: 0,
});

const rootElement = document.getElementById("root");
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}
