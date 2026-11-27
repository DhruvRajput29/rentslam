
import React from "react";
import "../../Styles/HomeComponents/successpage.css";
import arrow from "../../svgs/Vector.svg"
import Starrating from "../../svgs/starrating";
import Googlerating from "../../svgs/googlerating";

import star from "../../svgs/star.svg";
import google from "../../svgs/google.svg";

import one from "../../images/successslider/1.png";
import two from "../../images/successslider/2.png";
import three from "../../images/successslider/3.png";
import four from "../../images/successslider/4.png";
import five from "../../images/successslider/5.png";

const testimonials = [
    { name: "Jasmijn", image: one, time: "2 months" },
    { name: "Bruna", image: two, time: "3 months" },
    { name: "Felizia", image: three, time: "4 months" },
    { name: "Gabriel", image: four, time: "3 months" },
    { name: "Elissa", image: five, time: "2 months" },
];

const Successpage = () => {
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

                    <div className="review-rating trustpilot-rating">
                        <img src={star} alt="" />
                        <span>Trustpilot</span>
                        <small>4.8</small>
                        <Starrating rating={4.8} />
                    </div>

                    <div className="review-rating google-rating">
                        <img src={google} alt="" />
                        <small>4.7</small>
                        <Googlerating rating={4.7} />
                        <small>200 reviews</small>
                    </div>

                    <button className="testimonials-button">
                        <span>

                        Testimonials 
                        </span>
                        <img src={arrow} alt="" />
                    </button>

                </div>
            </div>
            </div>
        </section>
    );
};

export default Successpage;
