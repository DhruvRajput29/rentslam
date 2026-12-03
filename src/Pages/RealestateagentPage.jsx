import Costandbenefits from "../Components/RealestateagentComponents/Costandbenefits";
import Findyourhome from "../Components/RealestateagentComponents/Findyourhome";
import Realestateagentfirst from "../Components/RealestateagentComponents/Realestateagentfirst";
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