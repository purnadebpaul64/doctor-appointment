import React from "react";
import HomeHero from "../../Components/HomeHero/HomeHero";
import BestDoctors from "../../Components/BestDoctors/BestDoctors";
import { useLoaderData } from "react-router";

const Home = () => {
  const doctorsData = useLoaderData();
  return (
    <div>
      <HomeHero></HomeHero>
      <BestDoctors doctorsData={doctorsData}></BestDoctors>
    </div>
  );
};

export default Home;
