import React from "react";
import HeroHome from "../Components/Home/HeroHome";
import TrustedCompaniesPartners from "../Components/Home/TrustedCompaniesPartners";
import FeaturedJobs from "../Components/Home/FeaturedJobsOnHomePage";
import CandidatesTestimony from "../Components/Home/CandidatesTestimony";

const Home = () => {
  return (
    <>
      <HeroHome />
      <TrustedCompaniesPartners />
      <FeaturedJobs />
      <CandidatesTestimony />
    </>
  );
};

export default Home;
