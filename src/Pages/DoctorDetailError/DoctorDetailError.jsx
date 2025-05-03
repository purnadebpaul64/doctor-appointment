import React from "react";
import { Link, useParams } from "react-router";
import { FiPlusCircle } from "react-icons/fi";

const DoctorDetailError = () => {
  const { reg } = useParams();

  return (
    <section className="w-full lg:max-w-screen-2xl px-5 lg:px-14 my-4 lg:my-8 mx-auto">
      <div className="p-4 lg:p-12 bg-white rounded-3xl text-center space-y-3">
        <h1 className="text-3xl font-bold">No Doctor Found!</h1>
        <p>No Doctor Found With The Registration No-</p>
        <div className="flex gap-2 items-center justify-center">
          <FiPlusCircle />
          <p>{reg}</p>
        </div>
        <Link to={"/"}>
          <button className="btn btn-primary mt-6">View All Doctors</button>
        </Link>
      </div>
    </section>
  );
};

export default DoctorDetailError;
