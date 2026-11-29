import React from "react";

import HomeLanding from "../Home/HomeLanding";
import About from "../Agence/About";
import Classes from "../Projects/Classes";
import Story from "../Projects/Story";
import Testimonials from "../Agence/Testimonials";
import TeamMain from "../Team/TeamMain";
import Trainers from "../Team/Trainers";
import Footer from "../Home/Footer";
import SmoothScroll from "../3d/SmoothScroll";
import StackSection from "../3d/StackSection";
import { Contact } from "./Contact";
import BookCall from "../Contact/BookCall";

const Home = () => {
  return (
    <div className="w-full bg-black text-white">

      <SmoothScroll />


      <HomeLanding />

      <About />


      <TeamMain />



      <Story />

      <BookCall />

      <StackSection>
        
      <Testimonials />

      </StackSection>

      <StackSection>

        <Footer />

      </StackSection>

    </div>
  );
};

export default Home;