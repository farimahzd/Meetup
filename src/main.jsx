import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import Router from "./router/router.jsx";
import { FavoritesContextProvider } from "./store/favorites-context";

createRoot(document.getElementById("root")).render(
  <FavoritesContextProvider>
    <RouterProvider router={Router} />
  </FavoritesContextProvider>
);