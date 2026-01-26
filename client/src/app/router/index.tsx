import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { Suspense, lazy } from "react";
import { MainLayout } from "../../layouts/MainLayout";
import RouteLoader from "../../shared/components/RouteLoader";

// Lazy load pages
const Home = lazy(() => import("../../pages/client/home"));
const Contact = lazy(() => import("../../pages/client/contact"));
const NotFound = lazy(() => import("../../pages/client/notFound"));

const routes: RouteObject[] = [
  {
    // element: <MainLayout />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<RouteLoader />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<RouteLoader />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
