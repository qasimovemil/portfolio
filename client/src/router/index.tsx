import type { RouteObject } from "react-router-dom";
import Home from "../pages/client/home";
import Contact from "../pages/client/contact";
import NotFound from "../pages/client/notFound";

const ROUTES: RouteObject[]= [
    {
        path: "/",
        element: <Home/>
    },
    {
        path: "/contact",
        element: <Contact/>
    },
    {
        path: "*",
        element: <NotFound/>
    }
]

export default ROUTES;