import Aboutsection from "../Components/HomeComponents/Aboutsecion";
import ComparisonSection from "../Components/HomeComponents/Comparison";
import Hero from "../Components/HomeComponents/Hero";
import HowItWorks from "../Components/HomeComponents/Howitworks";
import Pricing from "../Components/HomeComponents/Pricing";
import Rentalsearch from "../Components/HomeComponents/RentalSearch";
import Rentslamsteps from "../Components/HomeComponents/Rentslamsteps";
import Reviews from "../Components/HomeComponents/Reviews";
import Successpage from "../Components/HomeComponents/successpage";
import Wheretolive from "../Components/HomeComponents/Wheretolive";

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