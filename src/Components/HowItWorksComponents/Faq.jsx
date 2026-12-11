
import React, { useState } from "react";
import "../../Styles/HowItWorksComponents/Faq.css";

import arrow from "../../svgs/Vector.svg";
import { Link } from "react-router-dom";

const Faq = () => {

    const [activeFaq, setActiveFaq] = useState(0);

    const details = [
        {
            title: "Question text goes here",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."
        },
        {
            title: "Question text goes here",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."
        },
        {
            title: "Question text goes here",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."
        },
        {
            title: "Question text goes here",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."
        },
        {
            title: "Question text goes here",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."
        }
    ];

    const handleFaqClick = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    return (
        <section className="faqsection">

            <div className="container">

                <div className="faqmain">

                    {/* LEFT CONTENT */}

                    <div className="faqleft">

                        <h1>FAQ'S</h1>

                        <p>
                            On the right, see the most frequently asked
                            questions about how RentSlam works. If you want
                            to see all frequently asked questions, click
                            the button below.
                        </p>

                        <Link to="/faq" className="common-btn faq-button">
                            <span>FAQ'S</span>
                            <img alt="" src={arrow} className="commonbtn-img"  />
                        </Link>

                    </div>

                    {/* RIGHT ACCORDION */}

                    <div className="faqright">

                        {details.map((detail, index) => {

                            const isActive = activeFaq === index;

                            return (
                                <div
                                    className={`faq-item ${isActive ? "active" : ""}`}
                                    key={index}
                                >

                                    {/* QUESTION */}

                                    <button
                                        className="faq-question"
                                        onClick={() => handleFaqClick(index)}
                                        aria-expanded={isActive}
                                    >

                                        <span className="faq-number">
                                            {index + 1}
                                        </span>

                                        <span className="faq-title">
                                            {detail.title}
                                        </span>

                                        <span className="faq-toggle">
                                            {isActive ? "−" : "+"}
                                        </span>

                                    </button>

                                    {/* ANSWER */}

                                    {isActive && (
                                        <div className="faq-answer">
                                            <p>{detail.text}</p>
                                        </div>
                                    )}

                                </div>
                            );

                        })}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Faq;
