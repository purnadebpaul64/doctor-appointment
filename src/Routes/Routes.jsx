import { createBrowserRouter } from "react-router";
import React from "react";
import Root from "../Pages/Root/Root";
import Home from "../Pages/Home/Home";
import DoctorDetails from "../Pages/DoctorDetails/DoctorDetails";
import DoctorDetailError from "../Pages/DoctorDetailError/DoctorDetailError";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Booking from "../Pages/Booking/Booking";
import Blogs from "../Pages/Blogs/Blogs";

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
        errorElement: <DoctorDetailError></DoctorDetailError>,
      },
      {
        path: "bookings",
        loader: () => fetch("/doctors.json"),
        Component: Booking,
      },
      {
        path: "blogs",
        loader: () => fetch("/blogs.json"),
        Component: Blogs,
      },
    ],
  },
  {
    path: "*",
    Component: ErrorPage,
  },
]);
