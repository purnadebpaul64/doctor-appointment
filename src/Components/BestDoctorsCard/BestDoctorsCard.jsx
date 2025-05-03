import React from "react";
import { FaRegRegistered } from "react-icons/fa6";
import { Link } from "react-router";

const BestDoctorsCard = ({ data }) => {
  const {
    image,
    experience,
    name,
    education,
    registration_number,
    availability,
  } = data;

  return (
    <div className="bg-white rounded-3xl p-6 space-y-4">
      <img
        className="rounded-2xl h-62 w-full object-cover object-top"
        src={image}
        alt=""
      />
      <div className="flex gap-3">
        <div>
          {availability ? (
            <div className="badge badge-soft badge-success">Available</div>
          ) : (
            <div className="badge badge-soft badge-warning">Not Available</div>
          )}
        </div>
        <div className="badge badge-soft badge-primary">
          {experience} Experience
        </div>
      </div>
      <h3 className="text-2xl font-bold">{name}</h3>
      <p className="text-[#6f6f6f] text-base">{education}</p>
      <div className="border-b-2 border-dashed border-gray-400"></div>
      <div className="flex gap-2 text-[#6f6f6f] text-base items-center">
        <FaRegRegistered />
        <p>Reg No: {registration_number}</p>
      </div>
      <Link to={`doctor-details/${registration_number}`}>
        <button className="btn btn-outline btn-primary w-full rounded-full">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default BestDoctorsCard;
