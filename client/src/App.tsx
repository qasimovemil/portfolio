import { SnackbarProvider } from "notistack"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import ROUTES from "./router/index";
const router = createBrowserRouter(ROUTES);


function App() {

  return (
    <>
      <SnackbarProvider>
      <RouterProvider router={router} />
    </SnackbarProvider>
    </>
  )
}

export default App
