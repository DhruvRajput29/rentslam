
import React, { useState, useEffect, useRef } from "react";

import step1 from "../../svgs/HowitworksComponents/step1.svg";
import step2 from "../../svgs/HowitworksComponents/step2.svg";
import step3 from "../../svgs/HowitworksComponents/step3.svg";
import bgimg from "../../images/HowitworkdPage/Image.png";

import "../../Styles/HowitworksComponents/FirstComponents.css";

const Firstcomponents = () => {

    const [activeStep, setActiveStep] = useState(0);
    const sectionRef = useRef(null);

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

    // UPDATE ACTIVE STEP WHEN PAGE SCROLLS
    useEffect(() => {

        const handleScroll = () => {

            // Keep the original normal layout on mobile
            if (window.innerWidth <= 600) return;

            const section = sectionRef.current;

            if (!section) return;

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            const scrollDistance =
                section.offsetHeight - window.innerHeight;

            if (scrollDistance <= 0) return;

            const scrollProgress =
                (window.scrollY - sectionTop) / scrollDistance;

            const progress = Math.max(0, Math.min(1, scrollProgress));

            const currentStep = Math.min(
                steps.length - 1,
                Math.floor(progress * steps.length)
            );

            setActiveStep(currentStep);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [steps.length]);

    // CLICK STEP AND SCROLL TO ITS POSITION
    const handleStepClick = (index) => {

        setActiveStep(index);

        if (window.innerWidth <= 600) return;

        const section = sectionRef.current;

        if (!section) return;

        const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

        const scrollDistance =
            section.offsetHeight - window.innerHeight;

        const targetPosition =
            sectionTop +
            (scrollDistance * index) / steps.length;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    };

    const selectedStep = steps[activeStep];

    return (
        <section className="first" ref={sectionRef}>

            <div className="container">

                <div className="firstpage">

                    {/* SECTION HEADING */}

                    <h1 className="first-title">
                        How <span>RentSlam</span> works
                    </h1>

                    {/* STEP NAVIGATION */}

                    <div className="left">

                        {steps.map((step, index) => (

                            <div
                                className={`steps ${
                                    activeStep === index ? "active" : ""
                                }`}
                                key={index}
                                onClick={() => handleStepClick(index)}
                            >

                                <img
                                    src={step.img}
                                    alt={`Step ${index + 1}`}
                                />

                                <p>{step.title}</p>

                            </div>

                        ))}

                    </div>

                    {/* CONTENT */}

                    <div className="first-content">

                        {/* LEFT TEXT */}

                        <div className="first-text">

                            <h2>{selectedStep.heading}</h2>

                            <p>{selectedStep.description}</p>

                            {selectedStep.details.map((detail, index) => (

                                <div
                                    className="first-description"
                                    key={index}
                                >

                                    <h3>{detail.title}</h3>

                                    <p>{detail.description}</p>

                                </div>

                            ))}

                        </div>

                        {/* RIGHT IMAGE */}

                        <div className="right">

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

export default Firstcomponents;
