
import { useState } from "react";
import "../../Styles/FaqComponents/FaqFirst.css";

import arrow from "../../svgs/Vector.svg";
import bgimg from "../../images/faqcomponents/Frame 427319113.optimized.webp";

// FAQ DATA
const faqData = [
    {
        id: 1,
        category: "Rent related",
        question: "Question text goes here",
        answer:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."
    },
    {
        id: 2,
        category: "Category",
        question: "Question text goes here",
        answer:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique."
    },
    {
        id: 3,
        category: "Category",
        question: "Question text goes here",
        answer:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique."
    },
    {
        id: 4,
        category: "Category",
        question: "Question text goes here",
        answer:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique."
    },
    {
        id: 5,
        category: "Category",
        question: "Question text goes here",
        answer:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique."
    }
];

// FAQ CATEGORIES
const categories = ["View all", "Rent related", "Category"];

const FaqFirst = () => {
    const [activeCategory, setActiveCategory] = useState("View all");
    const [openFaq, setOpenFaq] = useState(1);

    // FILTER FAQS
    const filteredFaqs =
        activeCategory === "View all"
            ? faqData
            : faqData.filter(
                (faq) => faq.category === activeCategory
            );

    // CHANGE CATEGORY
    const handleCategoryChange = (category) => {
        setActiveCategory(category);

        const firstFaq =
            category === "View all"
                ? faqData[0]
                : faqData.find(
                    (faq) => faq.category === category
                );

        setOpenFaq(firstFaq ? firstFaq.id : null);
    };

    // TOGGLE FAQ
    const handleFaqClick = (id) => {
        setOpenFaq((previousFaq) =>
            previousFaq === id ? null : id
        );
    };

    return (
        <section className="Faqfirstsection">
            <div className="container">
                <div className="Faqfirstmain">

                    {/* LEFT CONTENT */}
                    <div className="Faqfirstleft">

                        <div className="Faqfirstlefttop">
                            <h1>FAQ</h1>

                            <p>
                                Read the most common questions renters and
                                RentSlam users have about the housing market
                                and finding a rental property using RentSlam
                                or a rental agent.
                            </p>

                            <p>
                                If the answer to your question is really not
                                among them, please contact us.
                            </p>

                            <button
                                type="button"
                                className="common-btn faqcontactbutton"
                            >
                                <span>Contact</span>
                                <img alt="" src={arrow}  className="commonbtn-img" />
                            </button>
                        </div>

                        <div className="Faqfirstleftbottam">
                            <img 
                                src={bgimg}
                                alt="Canal and houses"
                            />
                        </div>

                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="Faqfirstright">

                        <h2>Frequently asked questions</h2>

                        {/* CATEGORY FILTERS */}
                        <div className="Faqcategories">
                            {categories.map((category) => (
                                <button
                                    type="button"
                                    key={category}
                                    className={
                                        activeCategory === category
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        handleCategoryChange(category)
                                    }
                                    aria-pressed={
                                        activeCategory === category
                                    }
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* FAQ SLIDER */}
                        <div className="Faqaccordion">
                            {filteredFaqs.map((faq) => {
                                const isOpen = openFaq === faq.id;

                                return (
                                    <div
                                        className={`Faqitem ${isOpen ? "open" : ""}`}
                                        key={faq.id}
                                    >
                                        <button
                                            type="button"
                                            className="Faqquestion"
                                            onClick={() => handleFaqClick(faq.id)}
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-${faq.id}`}
                                        >
                                            <span className="Faqquestiontext">
                                                <span className="Faqnumber">
                                                    {faq.id}
                                                </span>
                                                {faq.question}
                                            </span>

                                            <span
                                                className="Faqtoggle"
                                                aria-hidden="true"
                                            >
                                                {isOpen ? "×" : "+"}
                                            </span>
                                        </button>

                                        {/* SLIDING ANSWER */}
                                        <div
                                            className={`Faqanswer-wrapper ${isOpen ? "show" : ""}`}
                                            id={`faq-answer-${faq.id}`}
                                            aria-hidden={!isOpen}
                                            inert={!isOpen}
                                        >
                                            <div className="Faqanswer">
                                                <p>{faq.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default FaqFirst;
