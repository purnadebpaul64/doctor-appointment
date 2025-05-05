import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import { Outlet, useNavigation } from "react-router";
import { ToastContainer } from "react-toastify";

const Root = () => {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);
  return (
    <main className="bg-[#efefef]">
      <Navbar></Navbar>
      <ToastContainer></ToastContainer>
      {isNavigating && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white bg-opacity-70 z-50">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}
      <Outlet></Outlet>
      <Footer></Footer>
    </main>
  );
};

export default Root;
