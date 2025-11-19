import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Error from "./component/Error/Error";
import Root from "./layout/Root";
import Home from "./component/Home/Home";
import Profile from "./component/Profile/Profile";
import ProductDetails from "./component/ProductDetails/ProductDetails";
import Login from "./component/Login/Login";
import Register from "./component/Register/Register";
import AuthProvider from "./provider/AuthProvider";
import PrivateRoute from "./provider/PrivateRoute";
import Loading from "./component/Loading/Loading";
import ForgetPassword from "./component/Login/ForgetPassword ";
import About from "./component/About/About";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/toy/:id",
        element: (
          <PrivateRoute>
            <ProductDetails></ProductDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/forget-password",
        Component: ForgetPassword,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/about",
        element: (
          <PrivateRoute>
            <About></About>
          </PrivateRoute>
        ),
      },
    ],
  },

  {
    path: "*",
    Component: Error,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
