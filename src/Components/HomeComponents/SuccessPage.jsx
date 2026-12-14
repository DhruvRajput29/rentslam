
import React from "react";
import "../../Styles/HomeComponents/SuccessPage.css";

import arrow from "../../svgs/Vector.svg";
import Reviews from "../CommonComponents/Reviews";

import one from "../../images/successslider/1.webp";
import two from "../../images/successslider/2.optimized.webp";
import three from "../../images/successslider/3.webp";
import four from "../../images/successslider/4.optimized.webp";
import five from "../../images/successslider/5.optimized.webp";
import { Link } from "react-router-dom";

const testimonials = [
    { name: "Jasmijn", image: one, time: "2 months" },
    { name: "Bruna", image: two, time: "3 months" },
    { name: "Felizia", image: three, time: "4 months" },
    { name: "Gabriel", image: four, time: "3 months" },
    { name: "Elissa", image: five, time: "2 months" },
];

const SuccessPage = () => {
    return (
        <section className="success-section">
            <div className="container">

                <div className="success-container">

                    <h2 className="success-title">
                        Become one of the <span>40,000+ people</span>
                        <br />
                        who successfully rented their home using RentSlam.
                    </h2>

                    <div className="success-slider">
                        <div className="success-track">

                            {[0, 1, 2].map((group) => (
                                <div
                                    className="success-group"
                                    key={group}
                                    aria-hidden={group !== 0}
                                >
                                    {testimonials.map((item) => (
                                        <div className="success-card" key={item.name}>
                                            <div className="success-image">
                                                <img 
                                                    src={item.image}
                                                    alt={group === 0 ? item.name : ""}
                                                />
                                            </div>

                                            <h3>{item.name}</h3>

                                            <p>
                                                found a home in <strong>{item.time}</strong>
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ))}

                        </div>
                    </div>

                    <div className="success-footer">

                        <Reviews
                            trustpilotScore="4.8"
                            trustpilotStars={4.8}
                            googleScore="4.7"
                            googleStars={4.7}
                            purpleArrow={true}
                        />
                        <Link className="common-btn testimonials-button" to="/testimonals">
                            <span>Testimonials</span>
                            <img alt=""
                                src={arrow}
                                className="commonbtn-img"
                                
                            />
                        </Link>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default SuccessPage;
