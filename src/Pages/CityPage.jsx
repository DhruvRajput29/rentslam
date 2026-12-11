import Cityfifth from "../Components/CityComponents/CityFifth.jsx";
import Cityfirst from "../Components/CityComponents/CityFirst.jsx";
import Cityforth from "../Components/CityComponents/CityFourth.jsx";
import Citysecond from "../Components/CityComponents/CitySecond.jsx";
import Cityseventh from "../Components/CityComponents/CitySeventh.jsx";
import Citysixth from "../Components/CityComponents/CitySixth.jsx";
import Rentalsearch from "../Components/HomeComponents/RentalSearch";
import Faq from "../Components/HowItWorksComponents/Faq";
import Tipsandtricks from "../Components/RentoutyourplaceComponents/TipsAndTricks.jsx";

const CityPage=()=>{
    return(
        <>
        <Cityfirst/>
        <Citysecond/>
        <Tipsandtricks/>
        <Cityforth/>
        <Cityfifth/>
        <Citysixth/>
        <Cityseventh/>
        <Faq/>
        <Rentalsearch/>
        </>
    );
}
export default CityPage