import React from "react";
import heroimg from "../../assets/banner-img-1.png";

const HomeHero = () => {
  return (
    <section className="lg:max-w-screen-2xl px-4 lg:px-10 mx-auto my-3">
      <div className="p-4 lg:p-10 bg-linear-to-t from-[#ffffff] to-[#ffffff00] border-2 border-white rounded-[24px]">
        <div className="lg:w-[80%] lg:mx-auto text-center space-y-6">
          <h1 className="text-3xl lg:text-5xl font-bold">
            Dependable Care, Backed by Trusted Professionals.
          </h1>
          <p className="font-medium">
            Our platform connects you with verified, experienced doctors across
            various specialties — all at your convenience. Whether it's a
            routine checkup or urgent consultation, book appointments in minutes
            and receive quality care you can trust.
          </p>
          <div className="text-center flex items-center justify-center gap-4">
            <input
              className="bg-white w-[50%] rounded-full py-3 px-4 border-[1px] border-gray-200"
              type="email"
              placeholder="Search for doctor..."
            />
            <button className="py-3 px-3 lg:py-3 lg:px-8 bg-[#176AE5] rounded-full text-white font-bold">
              Search Now
            </button>
          </div>
        </div>
        <div className="w-[90%] mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4 mx-auto">
          <img src={heroimg} alt="" />
          <img className="hidden lg:flex" src={heroimg} alt="" />
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
