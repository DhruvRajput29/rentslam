import bgimg from "../../images/RealestateagentPage/Image (1).optimized.webp";
import "../../Styles/RealestateagentComponents/CostAndBenefits.css"
const CostAndBenefits=()=>{
    return(
        <>
            <section className="Costandbenefitssection">
                <div className="container">
                    <div className="Costandbenefitsmain">
                        <div className="Costandbenefitsleft">
                            <img src={bgimg} alt="Real estate rental agent service illustration" />
                        </div>
                        <div className="Costandbenefitsright">
                            <h1>Costs and benefits</h1>
                            <p>With RentSlam, you pay no commission to rent a property. You only pay for using our software. Read more about our pricing here.</p>
                            <p>With a rental agent provided by RentSlam, the cost is one month's rent + VAT. We can do a lot of work for you, and we make sure you're not stuck with a bad rental or a nasty lease. So if you want more security or just don't have the time to deal with it all yourself, that amount is well worth it. Fill out the form below if you would like to hire one of our rental agents to rent a house for you.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default CostAndBenefits