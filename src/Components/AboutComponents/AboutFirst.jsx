import arrow from "../../svgs/Vector.svg"
import bgimg from "../../images/AboutPage/aboutbg.webp"
import "../../Styles/AboutComponents/AboutFirst.css"
import { Link } from "react-router-dom";
const AboutFirst=()=>{
    return(
        <>
            <section className="realestatefirstrsection">
                <div className="container">
                    <div className="realestatefirstmain">
                        <div className="realestatefirstleft">
                            <h1>About <span>RentSlam</span> </h1>
                            <p>RentSlam was born out of personal frustrations with the rental market, specifically about renting in Amsterdam. It later turned out that renters in other cities such as Rotterdam, The Hague, and Utrecht experienced the same frustrating problems. That is why we have developed software to help everyone throughout the Netherlands find a rental home. Since 2016, we have been making the lives of home seekers a little easier every day.</p>
                            <div>

                            <Link to="/how-it-works" className="common-btn purple-button">
                                <span>How it works</span>
                                <img src={arrow} alt="white arrow"  className="commonbtn-img" />
                            </Link>
                            </div>
                        </div>
                        <div className="realestatefirstright">
                                <img src={bgimg} alt="About RentSlam illustration" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default AboutFirst