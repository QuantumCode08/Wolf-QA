import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginRoute from "./pages/login";
import SuccessRoute from "./pages/success";
import FormRoute from "./pages/form";
import DnDRoute from "./pages/dragAndDrop";
import ProductRoute from "./pages/pdp";


function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <LoginRoute />,
    },
    {
      path: "/success",
      element: <SuccessRoute />,
    },
    {
      path: "/form",
      element: <FormRoute />,
    },
    {
      path: "/dragAndDrop",
      element: <DnDRoute />,
    },
    {
      path: "/product/:productId",
      element: <ProductRoute />,
    },
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App;
