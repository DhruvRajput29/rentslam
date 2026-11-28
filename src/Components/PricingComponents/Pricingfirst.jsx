
import React, { useState } from "react";
import "../../Styles/PricingComponents/pricingfirst.css";
import google from "../../svgs/google.svg"
import star from "../../svgs/star.svg"
import icon1 from "../../svgs/PricingPage/icon1.svg";
import icon2 from "../../svgs/PricingPage/icon2.svg";
import icon3 from "../../svgs/PricingPage/icon3.svg";
import arrow from "../../svgs/Vector.svg";
import Googlerating from "../../svgs/googlerating";
import Starrating from "../../svgs/starrating";
import arroww from "../../svgs/herosection/hero arrow.svg"

const features = [
    {
        icon: icon1,
        text: <> <strong>No commission</strong> when you rent a property</>
    },
    {
        icon: icon2,
        text: <>Cancel easily <strong>at any time</strong></>
    },
    {
        icon: icon3,
        text: <> <strong>14 days</strong> money back guarentee</>
    },
];

const plans = [
    {
        id: 1,
        duration: "1 Month",
        oldPrice: "",
        price: "€29,95",
        billing: "Billed monthly",
        saving: "",
        badge: "",
        popular: false
    },
    {
        id: 2,
        duration: "2 Months",
        oldPrice: "€59,90",
        price: "€39,95",
        billing: "Billed bi-monthly",
        saving: "Save 33%",
        badge: "Most chosen",
        popular: true
    },
    {
        id: 3,
        duration: "3 Month",
        oldPrice: "€89,85",
        price: "€49,95",
        billing: "Billed quarterly",
        saving: "Save 44%",
        badge: "Best value",
        popular: false
    }
];

const Pricingfirst = () => {
    const [selectedPlan, setSelectedPlan] = useState(2);

    return (
        <section className="pricing-section">
            <div className="container">

                <div className="pricing-first-container">

                    {/* LEFT CONTENT */}
                    <div className="pricing-first-content">
                        <h2>
                            How fast are you going to
                            <span>
                                rent a house<span className="pricing-first-question"> ?</span>
                            </span>
                        </h2>

                        <p className="pricing-first-description">
                            For as little as 16.65 per month, you no longer waste time looking for a rental and you always respond on time, without stressing.
                        </p>

                        <div className="pricing-first-features">
                            {features.map((feature, index) => (
                                <div className="pricing-first-feature" key={index}>
                                    <div className="pricing-first-feature-icon">
                                        <img src={feature.icon} alt="" />
                                    </div>

                                    <p>{feature.text}</p>
                                </div>
                            ))}
                        </div>
                       
                        <div className="pricing-first-trustpilot">

    {/* TRUSTPILOT REVIEW */}
    <div className="pricing-first-trustpilot-review">
        <img src={star} alt="Trustpilot" />
        <span className="pricing-first-trustpilot-title">Trustpilot</span>
        <span>4.8</span>
        <Starrating rating={4.1} />
        <img src={arroww} alt="" />
    </div>

    {/* GOOGLE REVIEW */}
    <div className="pricing-first-google-review">
        <img src={google} alt="Google" />
        <span>4.7</span>
        <Googlerating grating={4.7} />
        <span>263 reviews</span>
        <img src={arroww} alt="" />
    </div>

</div>
                    </div>

                    {/* RIGHT PLANS */}
                    <div className="pricing-first-options">
                        {plans.map((plan) => (
                            <button
                                type="button"
                                key={plan.id}
                                onClick={() => setSelectedPlan(plan.id)}
                                className={`pricing-first-card ${selectedPlan === plan.id ? "selected-first-plan" : ""
                                    }`}
                            >
                                {plan.badge && (
                                    <span className="pricing-first-plan-badge">
                                        {plan.badge}
                                    </span>
                                )}

                                <div className="pricing-first-plan-top">
                                    <span className="pricing-first-plan-duration">
                                        {plan.duration}
                                    </span>

                                    <span className="pricing-first-plan-radio">
                                        {selectedPlan === plan.id && <span />}
                                    </span>
                                </div>

                                <div className="pricing-first-plan-prices">
                                    {plan.oldPrice && (
                                        <span className="pricing-first-old-price">
                                            {plan.oldPrice}
                                        </span>
                                    )}

                                    <strong>{plan.price}</strong>
                                </div>

                                <div className="pricing-first-plan-bottom">
                                    <span className="pricing-first-plan-billing">
                                        {plan.billing}
                                    </span>

                                    {plan.saving && (
                                        <span className="pricing-first-plan-saving">
                                            {plan.saving}
                                        </span>
                                    )}
                                </div>
                            </button>
                        ))}

                        <button className="pricing-first-start-btn" type="button">
                            Start with RentSlam
                            <img src={arrow} alt="" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricingfirst;
