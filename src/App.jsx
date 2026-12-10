
import Course from "../src/componant/LinkComponent/Course/Course";
import FigmaCard from "./FigmaCard/FigmaCard";
import Footer from "./Footer/Footer";
import LandingPage from "./landingPagestayle/LandingpageStayrle";
import PricingCard from "./PriceCard/PriceCard";
import PremiumFAQ from "./queation/Queastion";
import BusinessShowcase from "./ReuseAbleCode/AtoSlide";
import ComPany from "./SlideCopmniLogo/ComPany";

const App = () => {
  return (
    <div className=" h-auto w-screen flex flex-col items-center bg-black justify-center ">
      <LandingPage />
      <Course />
      <FigmaCard />
      <BusinessShowcase />
      <PricingCard />
      <PremiumFAQ />
      <ComPany />
      <Footer />
      
    </div>
  );
};

export default App;
