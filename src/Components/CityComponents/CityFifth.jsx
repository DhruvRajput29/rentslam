
import React from "react";

import "../../Styles/CityComponents/CityFifth.css";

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

const CityFifth = () => {
    return (
        <section className="Cityfifthsection">
            <div className="container">

                <div className="Cityfifthmain">

                    {/* LEFT CONTENT */}
                    <div className="Cityfifthcontent">

                        <h2>
                            How We can help you in 
                            <span> Amsterdam</span>
                        </h2>

                        <p>
                           Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
                        </p>

                        <button className="Cityfifthbutton common-btn ">
                            <span>See how it works</span>
                            <img alt="" src={arrow} className="commonbtn-img"  />
                        </button>

                    </div>

                    {/* RIGHT STATISTICS */}
                    <div className="Cityfifthstatistics">

                        {statistics.map((item) => (
                            <div className="Cityfifthstatitem" key={item.number}>

                                <div className="Cityfifthstaticon">
                                    <img alt="" src={item.icon}  />
                                </div>

                                <div className="Cityfifthstatcontent">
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

export default CityFifth;
