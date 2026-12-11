
import React from "react";
import { Link } from "react-router-dom";
import "../../Styles/HomeComponents/Aboutsection.css";

import arrow from "../../svgs/Vector.svg";
import home from "../../svgs/aboutsection/home.svg";
import contact from "../../svgs/aboutsection/contact.svg";
import calander from "../../svgs/aboutsection/calander.svg";

const statistics = [
    {
        icon: home,
        number: "500",
        description: "New rental listings every day"
    },
    {
        icon: contact,
        number: "40,000+",
        description: "Properties rented using RentSlam"
    },
    {
        icon: calander,
        number: "6 weeks",
        description: "Average time from subscribing to moving in"
    }
];

const Aboutsection = () => {
    return (
        <section className="Aboutsection">
            <div className="container">

                <div className="Aboutsectionmain">

                    {/* LEFT CONTENT */}
                    <div className="Aboutsectioncontent">

                        <h2>
                            The power of
                            <span> RentSlam</span>
                        </h2>

                        <p>
                            Since 2016, we have helped more than 25,000 people find their new rental home. Because we are faster than all other services, you can respond to properties before others do. As a result, most RentSlammers find a home within six weeks, much faster than the nine months it usually takes to find a house in the Netherlands.
                        </p>


                        <Link to="/how-it-works" className="common-btn purple-button">
                            <span>See how it works</span>
                            <img alt="" src={arrow} className="commonbtn-img"  />
                        </Link>

                    </div>

                    {/* RIGHT STATISTICS */}
                    <div className="Aboutsectionstatistics">

                        {statistics.map((item) => (
                            <div
                                className="Aboutsectionstatitem"
                                key={item.number}
                            >

                                <div className="Aboutsectionstaticon">
                                    <img alt="" src={item.icon}  />
                                </div>

                                <div className="Aboutsectionstatcontent">
                                    <h3>{item.number}</h3>
                                    <p>{item.description}</p>
                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Aboutsection;
