import "../../Styles/HowItWorksComponents/RentSlam.css"
import bgimg from "../../images/HowitworkdPage/rentlamimg.webp"

import home from "../../svgs/aboutsection/home.svg"
import contact from "../../svgs/aboutsection/contact.svg"
import calander from "../../svgs/aboutsection/calander.svg"
import arrow from "../../svgs/Vector.svg"
import { Link } from "react-router-dom"
const RentSlam = () => {

    const details = [
        {
            img: home,
            title: "500+",
            extra: <>New rental properties <strong> per day</strong></>
        }, {
            img: contact,
            title: "40,000+",
            extra: <><strong>Homes rented </strong> thanks to RentSlam</>
        }, {
            img: calander,
            title: "6 weeks",
            extra: <>Average from signing up to<strong>  moving in</strong></>
        }
    ]
    return (
        <>
            <section className="outersection">
                <div className="container">
                    <div className="maincontainer">
                        <div className="left">
                            <img src={bgimg} alt="RentSlam service illustration" />
                        </div>
                        <div className="right">
                            <div className="firstcontent">
                                <h1>The power of RentSlam</h1>
                                <p>As of 2016, we have already helped more than 40,000 people find a rental property. Because we search many more places and are much faster than any other service, you can respond to more properties sooner. As a result, most RentSlamers find a home within six weeks, much faster than the nine months without RentSlam. </p>
                            </div>
                            
                            <div className="secondcontent">
                            {
                                details.map((item) => (
                                    <div className="item" key={item.title}>
                                        <div className="icon">
                                            <img src={item.img} alt={item.title} />
                                        </div>

                                        <div className="content">
                                            <h3>{item.title}</h3>
                                            <p>{item.extra}</p>
                                        </div>
                                    </div>
                                ))
                            }
                            </div>
                            <div className="buttons">
                                <Link className="common-btn signup">
                                    <span>Sign up</span>
                                    <img alt="" src={arrow}  className="commonbtn-img" />
                                </Link>
                                <Link className="common-btn  pricing" to="/pricing">
                                    <span>Pricing</span>
                                    <img alt="" src={arrow}  className="commonbtn-img" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default RentSlam