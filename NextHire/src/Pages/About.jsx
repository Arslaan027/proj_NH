import React from "react";
import HeroAboutSection from "../Components/About/HeroAboutSection";
import MissionAndStory from "../Components/About/MissionAndStory";
import Values from "../Components/About/Values";
import Teams from "../Components/About/Teams";

const About = () => {
  return (
    <>
      <HeroAboutSection />
      <MissionAndStory />
      <Values />
      <Teams />
    </>
  );
};

export default About;
