import Costandbenefits from "../Components/RealestateagentComponents/CostAndBenefits.jsx";
import Findyourhome from "../Components/RealestateagentComponents/FindYourHome.jsx";
import Realestateagentfirst from "../Components/RealestateagentComponents/RealEstateAgentFirst.jsx";
import Faq from "../Components/HowItWorksComponents/Faq";
import Rentalsearch from "../Components/HomeComponents/RentalSearch";
import RentalAgentForm from "../Components/RealestateagentComponents/RentalAgentForm";

const RealestateagentsPage=()=>{
    return(
        <>
            <Realestateagentfirst/>
            <Findyourhome/>
            <Costandbenefits/>
            <RentalAgentForm/>
            <Faq/>
            <Rentalsearch/>
        </>
    );
}
export default RealestateagentsPage