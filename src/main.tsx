import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { appRoutes } from "@routes";
import { RouterProvider } from "react-router";

import "@styles";

const divRoot = document.getElementById("root")
const root = createRoot(divRoot!);

root.render(
  <StrictMode>
    <RouterProvider router={appRoutes} />
  </StrictMode>
);