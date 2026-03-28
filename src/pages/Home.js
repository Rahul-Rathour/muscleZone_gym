import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Pricing } from "../components/Pricing";
import { Gallery } from "../components/Gallery";
import { Champions } from "../components/Champions";
import { Associations } from "../components/Associations";

export default function Home() {
  return (
    <>
      {/* <StickyNavbar /> */}
      <Hero />
      <Features />
      <Champions/>
      <Pricing />
      <Gallery />
      <Associations/>
      {/* <Footer /> */}
    </>
  );
}