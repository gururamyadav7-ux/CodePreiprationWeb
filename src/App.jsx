
import Course from "../src/componant/LinkComponent/Course/Course";
import FigmaCard from "./FigmaCard/FigmaCard";
import Footer from "./Footer/Footer";
import LandingPage from "./landingPagestayle/LandingpageStayrle";
import PricingCard from "./PriceCard/PriceCard";
import PremiumFAQ from "./queation/Queastion";
import BusinessShowcase from "./ReuseAbleCode/AtoSlide";

const App = () => {
  return (
    <div className=" h-auto w-screen flex flex-col items-center bg-slate-950 justify-center ">
      <LandingPage />
      <Course />
      <FigmaCard />
      <BusinessShowcase/>
      <PricingCard />
      <PremiumFAQ />
      <Footer />
    </div>
  );
};

export default App;
