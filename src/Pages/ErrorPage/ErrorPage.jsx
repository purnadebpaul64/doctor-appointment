import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import error from "../../assets/404-error-medical-professional.jpg";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <section>
      <Navbar></Navbar>
      <div className="lg:max-w-screen-md mx-auto my-12 flex flex-col items-center space-y-5">
        <img className="w-94 rounded-2xl" src={error} alt="" />
        <h2 className="text-3xl font-bold text-red-400">
          404 - Page Not Found
        </h2>
        <p>Opps! The Page Your Are Looking For Dosen't exist.</p>
        <Link to={"/"}>
          <button class="btn btn-primary">Go Back Home</button>
        </Link>
      </div>
    </section>
  );
};

export default ErrorPage;
