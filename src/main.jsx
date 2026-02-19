import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { router } from "./router/router.jsx";
import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import store from "./store.js";
import 'react-loading-skeleton/dist/skeleton.css'
import GlobalDataLoader from "./components/GlobalData/GlobalDataLoader";


const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <GlobalDataLoader>
          <RouterProvider router={router} />
          <Toaster richColors position="top-center" />
        </GlobalDataLoader>
      </QueryClientProvider>
    </Provider>
  </StrictMode>
);
