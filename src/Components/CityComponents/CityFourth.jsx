
import React, { useState } from "react";

import step1 from "../../svgs/HowItWorksComponents/step1.svg";
import step2 from "../../svgs/HowItWorksComponents/step2.svg";
import step3 from "../../svgs/HowItWorksComponents/step3.svg";
import bgimg from "../../images/CityComponents/Image-4.optimized.webp";

import "../../Styles/CityComponents/CityFourth.css";

const CityFourth = () => {

    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        {
            img: step1,
            title: "Create your search profiles",
            heading: "Select your wishes",
            description:
                "You tell us what you are looking for in terms of location, bedrooms, budget, etc. by filling out your profile, then we know which properties to send you. You can activate 4 search profiles at the same time.",

            details: [
                {
                    title: "1000+ rental websites are scanned using your search profiles",
                    description:
                        "Because we analyze the entire market, we find many homes that don't show up on aggregate sites like Pararius or Funda. So fewer competitors and more rentals for you."
                },
                {
                    title: "You can always change your search profiles if your housing requirements change",
                    description:
                        "You can log into your RentSlam environment at any time and adjust your housing preferences. This way you will always keep receiving the best matches and be sent more suitable homes."
                }
            ],

            image: bgimg
        },

        {
            img: step2,
            title: "Apply to matching listings",
            heading: "Apply to matching listings",
            description:
                "Receive matching rental properties based on your search preferences and find homes that suit your requirements.",

            details: [
                {
                    title: "Find suitable rental properties",
                    description:
                        "Discover rental properties that match your preferred location, budget and housing requirements."
                },
                {
                    title: "Never miss a matching listing",
                    description:
                        "Stay updated with new rental opportunities and respond to suitable listings as quickly as possible."
                }
            ],

            image: bgimg
        },

        {
            img: step3,
            title: "Go to viewings and rent your house",
            heading: "Visit your favourite homes",
            description:
                "Once you find a suitable property, you can arrange a viewing and experience your potential new home.",

            details: [
                {
                    title: "Schedule your property viewings",
                    description:
                        "Visit the properties that match your requirements and get a better understanding of your future home."
                },
                {
                    title: "Find your new home",
                    description:
                        "Choose the property that feels right for you and take the next step towards renting your new home."
                }
            ],

            image: bgimg
        }
    ];

    const selectedStep = steps[activeStep];

    return (
        <section className="Cityforthsection">
            <div className="container">

                <div className="Cityforthmain">

                    {/* SECTION HEADING */}
                    <h1 className="Cityforthtitle">
                        {/* How <span>RentSlam</span> works */}
                    </h1>

                    {/* STEP NAVIGATION */}
                    <div className="Cityforthsteps">

                        {steps.map((step, index) => (
                            <div
                                className={`Cityforthstep ${
                                    activeStep === index ? "active" : ""
                                }`}
                                key={index}
                                onClick={() => setActiveStep(index)}
                            >
                                <img 
                                    src={step.img}
                                    alt={`${step.title} - step ${index + 1}`}
                                />

                                <p>{step.title}</p>
                            </div>
                        ))}

                    </div>

                    {/* CONTENT */}
                    <div className="Cityforthcontent">

                        {/* LEFT TEXT */}
                        <div className="Cityforthtext">

                            <h2>{selectedStep.heading}</h2>

                            <p>{selectedStep.description}</p>

                            {selectedStep.details.map((detail, index) => (
                                <div
                                    className="Cityforthdescription"
                                    key={index}
                                >
                                    <h3>{detail.title}</h3>

                                    <p>{detail.description}</p>
                                </div>
                            ))}

                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="Cityforthright">
                            <img 
                                src={selectedStep.image}
                                alt={selectedStep.heading}
                            />
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default CityFourth;
