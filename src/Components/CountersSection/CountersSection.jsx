import React from "react";
import CounterSectionCard from "../CounterSectionCard/CounterSectionCard";

const CountersSection = () => {
  return (
    <section className="lg:max-w-screen-2xl px-5 lg:px-14 mx-auto my-16 space-y-4 ">
      <div className="lg:w-[80%] mx-auto text-center mb-8">
        <h2 className="text-3xl lg:text-[40px] mb-5 lg:mb-0 font-bold">
          We Provide Best Medical Services
        </h2>
        <p className="text-[#0f0f0f]">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.{" "}
        </p>
      </div>
      <div>
        <CounterSectionCard></CounterSectionCard>
      </div>
    </section>
  );
};

export default CountersSection;
