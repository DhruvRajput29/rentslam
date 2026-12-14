
import React, { useEffect, useState, useRef } from "react";
import "../../Styles/HomeComponents/RentSlamSteps.css";

import iphone from "../../svgs/iPhone 14.min.svg";
import macbook from "../../svgs/Device - Macbook Pro.min.svg";

const steps = [
    {
        number: "01.",
        title: "Always on point with the unique RentSlam Webapp",
        description:
            "To make your search process even easier, we have developed our own web app.",
        color: "blue"
    },
    {
        number: "02.",
        title: "Show your preferences",
        description:
            "Select your preferred cities, rental budget and property requirements to find homes that match your needs.",
        color: "sky"
    },
    {
        number: "03.",
        title: "Set up notifications",
        description:
            "Receive instant notifications whenever a new rental property matches your preferences.",
        color: "orange"
    },
    {
        number: "04.",
        title: "Get the perfect rental",
        description:
            "Be among the first to respond to new properties and get closer to finding your dream home.",
        color: "pink"
    }
];

const RentSlamSteps = () => {
    const [activeStep, setActiveStep] = useState(0);
    const sectionRef = useRef(null);

    // CLICK TO SELECT A STEP
    const handleStepClick = (step) => {
        const section = sectionRef.current;

        if (!section) return;

        const stepIndex = steps.indexOf(step);

        // Immediately activate the clicked step
        setActiveStep(stepIndex);

        // Calculate the corresponding scroll position
        const sectionStart =
            section.getBoundingClientRect().top + window.scrollY;

        const scrollDistance =
            section.offsetHeight - window.innerHeight;

        const progress = (stepIndex + 0.5) / steps.length;

        const targetScroll =
            sectionStart + scrollDistance * progress;

        // Jump directly to the selected step
        window.scrollTo({
            top: targetScroll,
            behavior: "auto"
        });
    };

    // SCROLL-BASED STEP CHANGE
    useEffect(() => {
        let ticking = false;

        const updateActiveStep = () => {
            const section = sectionRef.current;

            if (!section) {
                ticking = false;
                return;
            }

            const sectionStart =
                section.getBoundingClientRect().top + window.scrollY;

            const scrollDistance =
                section.offsetHeight - window.innerHeight;

            const currentScroll = window.scrollY - sectionStart;

            const progress = scrollDistance > 0
                ? Math.max(
                    0,
                    Math.min(1, currentScroll / scrollDistance)
                )
                : 0;

            const stepIndex = Math.min(
                steps.length - 1,
                Math.floor(progress * steps.length)
            );

            setActiveStep(previous =>
                previous === stepIndex ? previous : stepIndex
            );

            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateActiveStep);
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        window.addEventListener("resize", handleScroll);

        updateActiveStep();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    // PUT ACTIVE STEP FIRST
    const displayedSteps = [
        ...steps.slice(activeStep),
        ...steps.slice(0, activeStep)
    ];

    return (
        <section className="walkthrough-section" ref={sectionRef}>

            <div className="walkthrough-stage">

                <div className="container walkthrough-inner">

                    <div className="walkthrough-container">

                        {/* LEFT SIDE */}
                        <div className="walkthrough-content">

                            <div
                                className="walkthrough-track"
                                key={activeStep}
                            >
                                {displayedSteps.map((step, index) => (
                                    <div
                                        className={`walkthrough-step ${
                                            index === 0 ? "active" : ""
                                        }`}
                                        key={step.number}
                                        onClick={() => handleStepClick(step)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Select step ${step.number} ${step.title}`}
                                        aria-current={index === 0 ? "step" : undefined}
                                        onKeyDown={(event) => {
                                            if (
                                                event.key === "Enter" ||
                                                event.key === " "
                                            ) {
                                                event.preventDefault();
                                                handleStepClick(step);
                                            }
                                        }}
                                    >
                                        <h2 className={`step-number ${step.color}`}>
                                            {step.number}
                                        </h2>

                                        <div className="step-information">
                                            <h3>{step.title}</h3>

                                            {index === 0 && (
                                                <p key={step.number}>
                                                    {step.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div className="walkthrough-visual">

                            <div
                                className={`visual-background ${steps[activeStep].color}`}
                            />

                            <div className="mockup-images">

                                <img 
                                    className="desktop-mockup"
                                    src={macbook}
                                    alt="RentSlam desktop dashboard"
                                />

                                <img 
                                    className="mobile-mockup"
                                    src={iphone}
                                    alt="RentSlam mobile application"
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default RentSlamSteps;
