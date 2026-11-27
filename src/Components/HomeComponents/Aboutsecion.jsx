
import React from "react";
import "../../Styles/HomeComponents/Aboutsection.css";
import arrow from "../../svgs/Vector.svg"
import home from "../../svgs/aboutsection/home.svg"
import contact from "../../svgs/aboutsection/contact.svg"
import calander from "../../svgs/aboutsection/calander.svg"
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
        <section className="power-section">
            <div className="container">

            <div className="power-container">

                {/* LEFT CONTENT */}
                <div className="power-content">
                    <h2>
                        The power of
                        <span> RentSlam</span>
                    </h2>

                    <p>
                        Since 2016, we have helped thousands of people
                        find their rental home. Because we are faster
                        than other services, we are prepared to respond
                        to new listings quickly. As a result, RentSlam
                        has helped many people find a home.
                    </p>

                    <button className="purple-button">
                        <span>
                        See how it works 
                        </span>
                        <img src={arrow} alt="" />
                    </button>
                </div>

                {/* RIGHT STATISTICS */}
                <div className="power-statistics">
                    {statistics.map((item) => (
                        <div className="stat-item" key={item.number}>

                            <div className="stat-icon">
                                <img src={item.icon} alt="" />
                            </div>

                            <div className="stat-content">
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
