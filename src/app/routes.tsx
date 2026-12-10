import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import V2Page from "../pages/V2/V2Page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <V2Page /> },

    ],
  },
]);
