import React, { useState } from "react";
import BestDoctorsCard from "../BestDoctorsCard/BestDoctorsCard";

const BestDoctors = ({ doctorsData }) => {
  const [sliceValue, setSliceValue] = useState(6);
  const handleBtnClick = () => {
    setSliceValue(doctorsData.length);
  };
  return (
    <section className="lg:max-w-screen-2xl px-5 lg:px-14 mx-auto my-16 space-y-4 ">
      <div className="lg:w-[80%] mx-auto text-center mb-8">
        <h2 className="text-3xl lg:text-[40px] font-bold">Our Best Doctors</h2>
        <p className="text-[#0f0f0f]">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {doctorsData.slice(0, sliceValue).map((data) => (
          <BestDoctorsCard
            key={data.registration_number}
            data={data}
          ></BestDoctorsCard>
        ))}
      </div>
      <div className="text-center mt-10">
        <button
          onClick={() => handleBtnClick()}
          className="btn btn-primary rounded-full"
        >
          View All Doctors
        </button>
      </div>
    </section>
  );
};

export default BestDoctors;
