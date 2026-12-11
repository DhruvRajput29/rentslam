import Aboutsection from "../Components/HomeComponents/AboutSection.jsx";
import ComparisonSection from "../Components/HomeComponents/Comparison";
import Hero from "../Components/HomeComponents/Hero";
import HowItWorks from "../Components/HomeComponents/HowItWorks.jsx";
import Pricing from "../Components/HomeComponents/Pricing";
import Rentalsearch from "../Components/HomeComponents/RentalSearch";
import Rentslamsteps from "../Components/HomeComponents/RentSlamSteps.jsx";
import Reviews from "../Components/HomeComponents/Reviews";
import Successpage from "../Components/HomeComponents/SuccessPage.jsx";
import Wheretolive from "../Components/HomeComponents/WhereToLive.jsx";

const HomePage=()=>{
    return(
        <>
        <Hero/>
        <HowItWorks/>
        <Aboutsection/>
        <Successpage/>
        <ComparisonSection/>
        <Wheretolive/>
        <Rentslamsteps/>
        <Pricing/>
        <Reviews/>
        <Rentalsearch/>
        </>
    );
}
export default HomePage