import Pricingfirst from "../Components/PricingComponents/Pricingfirst";
import Successpage from "../Components/HomeComponents/successpage";
import ComparisonSection from "../Components/HomeComponents/Comparison";
import HowItWorks from "../Components/HomeComponents/Howitworks";
import Faq from "../Components/HowItWorksComponents/Faq";
import Rentalsearch from "../Components/HomeComponents/RentalSearch";

const PricingPage=()=>{
    return(
        <>
            <Pricingfirst/>
            <Successpage/>
            <ComparisonSection/>
            <HowItWorks/>
            <Faq/>
            <Rentalsearch/>
        </>
    );
}
export default PricingPage