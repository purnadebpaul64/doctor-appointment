import React from "react";
import doctor from "../../assets/success-doctor.png";
import patients from "../../assets/success-patients.png";
import review from "../../assets/success-review.png";
import staffs from "../../assets/success-staffs.png";

import CountUp from "react-countup";

const CounterSectionCard = () => {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
      <div className="p-5 lg:p-10 bg-white rounded-3xl">
        <img className="pb-4" src={doctor} alt="" />
        <CountUp
          start={0}
          end={199}
          duration={5}
          suffix="+"
          delay={2}
          className="text-3xl lg:text-6xl font-bold"
        />
        <p className="text-[#6f6f6f] pt-2">Total Doctors</p>
      </div>

      <div className="p-5 lg:p-10 bg-white rounded-3xl">
        <img className="pb-4" src={review} alt="" />
        <CountUp
          start={0}
          end={467}
          duration={5}
          suffix="+"
          delay={2}
          className="text-3xl lg:text-6xl font-bold"
        />
        <p className="text-[#6f6f6f] pt-2">Total Reviews</p>
      </div>

      <div className="p-5 lg:p-10 bg-white rounded-3xl">
        <img className="pb-4" src={patients} alt="" />
        <CountUp
          start={0}
          end={1900}
          duration={5}
          suffix="+"
          delay={2}
          className="text-3xl lg:text-6xl font-bold"
        />
        <p className="text-[#6f6f6f] pt-2">Total Patients</p>
      </div>

      <div className="p-5 lg:p-10 bg-white rounded-3xl">
        <img className="pb-4" src={staffs} alt="" />
        <CountUp
          start={0}
          end={300}
          duration={5}
          suffix="+"
          delay={2}
          className="text-3xl lg:text-6xl font-bold"
        />
        <p className="text-[#6f6f6f] pt-2">Total Stuffs</p>
      </div>
    </section>
  );
};

export default CounterSectionCard;
