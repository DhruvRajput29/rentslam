import Pricingfirst from "../Components/PricingComponents/PricingFirst.jsx";
import Successpage from "../Components/HomeComponents/SuccessPage.jsx";
import ComparisonSection from "../Components/HomeComponents/Comparison";
import HowItWorks from "../Components/HomeComponents/HowItWorks.jsx";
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