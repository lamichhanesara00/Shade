import React from "react";
import HomeHero from "./HomeHero";
import HomeInrto from "./HomeInrto";
import HomeServices from "./HomeServices";
import HomeTestimonials from "./HomeTestimonials";
import whychoose from "./whychoose";

export default function HomeMain() {
  return (
    <div>
      <HomeHero />
      <HomeInrto />
      <HomeServices />
      <HomeTestimonials />
      <whychoose />
    </div>
  );
}
