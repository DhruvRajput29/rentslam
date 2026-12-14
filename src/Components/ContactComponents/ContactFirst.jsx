
import { useState } from "react";
import "../../Styles/ContactComponents/Contactfirst.css";

import bgimg from "../../images/ContactComponents/contactbgimg.optimized.webp";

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

const categories = ["View all", "Rent related", "Category"];

const Contactfirst = () => {

    // FAQ STATES
    const [activeCategory, setActiveCategory] = useState("View all");
    const [openFaq, setOpenFaq] = useState(1);

    // FILTER FAQS
    const filteredFaqs =
        activeCategory === "View all"
            ? faqData
            : faqData.filter(
                  (item) => item.category === activeCategory
              );

    // CHANGE CATEGORY
    const handleCategoryChange = (category) => {
        setActiveCategory(category);

        const firstFaq =
            category === "View all"
                ? faqData[0]
                : faqData.find(
                      (item) => item.category === category
                  );

        setOpenFaq(firstFaq ? firstFaq.id : null);
    };

    // TOGGLE FAQ
    const handleFaqClick = (id) => {
        setOpenFaq((previous) =>
            previous === id ? null : id
        );
    };

    return (
        <section className="Contactfirst">
            <div className="container">
                <div className="Contactfirstmain">

                    {/* LEFT CONTENT */}
                    <div className="Contactfirstmainleft">
                        <div>

                        <h1>Contact</h1>

                        <p>
                            If you have any questions for RentSlam, you can
                            of course contact us. But before you do, please
                            read our Frequently Asked Questions to see if
                            your answer isn't already listed there.
                        </p>
                        </div>

                        <img src={bgimg} alt="Contact RentSlam illustration" />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="Contactfirstmainright">

                        <h1>FAQ’s</h1>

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

                        {/* FAQ ACCORDION */}
                        <div className="Faqaccordion">
                            {filteredFaqs.map((item) => {
                                const isOpen = openFaq === item.id;

                                return (
                                    <div
                                        className={`Faqitem ${
                                            isOpen ? "open" : ""
                                        }`}
                                        key={item.id}
                                    >
                                        <button
                                            type="button"
                                            className="Faqquestion"
                                            onClick={() =>
                                                handleFaqClick(item.id)
                                            }
                                            aria-expanded={isOpen}
                                            aria-controls={`contact-faq-${item.id}`}
                                        >
                                            <span className="Faqquestiontext">
                                                <span className="Faqnumber">
                                                    {item.id}
                                                </span>

                                                {item.question}
                                            </span>

                                            <span
                                                className="Faqtoggle"
                                                aria-hidden="true"
                                            >
                                                {isOpen ? "×" : "+"}
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div
                                                className="Faqanswer"
                                                id={`contact-faq-${item.id}`}
                                            >
                                                <p>{item.answer}</p>
                                            </div>
                                        )}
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

export default Contactfirst;
