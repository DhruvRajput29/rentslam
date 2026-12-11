
import React from "react";
import { Link } from "react-router-dom";
import "../../Styles/HomeComponents/HowItWorks.css"
import downtoup from "../../svgs/downtoup.svg"
import uptodown from "../../svgs/uptodown.svg"
import arrow from "../../svgs/Vector.svg"


const steps = [
    {
        number: "1",
        title: "Tell us what you're looking for",
        description:
            "With your personal search data, you can quickly find a suitable home. You can adjust your requirements at any time.",
        connector: downtoup
    },
    {
        number: "2",
        title: "Be the first to receive new listings",
        description:
            "You will receive all rental properties that match your search profile within 30 seconds via email and WhatsApp.",
        connector: uptodown
    },
    {
        number: "3",
        title: "Rent your house faster",
        description:
            "Thanks to RentSlam you are the first to respond to a new home. This means you will be invited more often."
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works">
            <div className="container">


                <div className="how-container">

                    <h2>
                        How <span>Rentslam</span> works
                    </h2>

                    <div className="steps-container">
                        {steps.map((step, index) => (
                            <div className="step-wrapper" key={step.number}>

                                <div className="step">
                                    <div className="how-step-number">
                                        {step.number}
                                    </div>

                                    <h3>{step.title}</h3>

                                    <p>{step.description}</p>
                                </div>

                                {step.connector && (
                                    <img alt=""
                                        className={`step-connector connector-${index + 1}`}
                                        src={step.connector}
                                        
                                    />
                                )}

                            </div>
                        ))}
                    </div>

                    <Link to="/how-it-works" className="common-btn purple-button">
                        <span>Learn more</span>
                        <img alt="" src={arrow} className="commonbtn-img"  />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
