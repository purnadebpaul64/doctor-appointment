import { createBrowserRouter } from "react-router";
import React from "react";
import Root from "../Pages/Root/Root";
import Home from "../Pages/Home/Home";
import DoctorDetails from "../Pages/DoctorDetails/DoctorDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("/doctors.json"),
        Component: Home,
      },
      {
        path: "doctor-details/:reg",
        loader: () => fetch("/doctors.json"),
        Component: DoctorDetails,
      },
    ],
  },
  {
    path: "*",
    element: <h1>Error</h1>,
  },
]);
