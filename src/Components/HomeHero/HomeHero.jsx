import React from "react";
import hetoimg from "../../assets/banner-img-1.png";

const HomeHero = () => {
  return (
    <section className="w-[95%] mx-auto border-2 border-white rounded-3xl py-8 px-40  mt-2  bg-linear-to-t from-white to-[#ffffffa1] ">
      <div className="text-center">
        <h1 className="text-5xl font-black">
          Dependable Care, Backed by Trusted Professionals.
        </h1>
        <p className="font-medium pt-3 pb-6">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
      <div className="text-center flex items-center justify-center gap-4">
        <input
          className="bg-white w-[50%] rounded-full py-3 px-4 border-[1px] border-gray-200"
          type="email"
          placeholder="Search for doctor..."
        />
        <button className="py-3 px-8 bg-[#176AE5] rounded-full text-white font-bold">
          Search Now
        </button>
      </div>
      {/* <div>
        <img src={hetoimg} alt="" />
      </div> */}
    </section>
  );
};

export default HomeHero;
