
import React, { useState } from "react";
import "../../Styles/HomeComponents/Pricing.css";

import profileIcon from "../../svgs/pricing icons/profile.svg";
import homeIcon from "../../svgs/pricing icons/home.svg";
import clockIcon from "../../svgs/pricing icons/clock.svg";
import sitesIcon from "../../svgs/pricing icons/sites.svg";
import whatsappIcon from "../../svgs/pricing icons/whatsapp.svg";
import backIcon from "../../svgs/pricing icons/back.svg";
import arrow from "../../svgs/Vector.svg";

const features = [
    {
        icon: profileIcon,
        text: <>Create a profile to access <strong>new and exclusive </strong>  listings instantly</>
    },
    {
        icon: homeIcon,
        text: <>Rent your home <strong> within six weeks</strong>  on average</>
    },
    {
        icon: clockIcon,
        text: <>Receive all matching rental properties <strong>within 30 seconds </strong></>
    },
    {
        icon: sitesIcon,
        text: <> <strong>With 1000+ rental sites </strong>, the largest offering in the Netherlands</>
    },
    {
        icon: whatsappIcon,
        text: <>Be the first to respond with RentSlam and <strong> rent your home faster</strong> </>
    },
    {
        icon: backIcon,
        text: <><strong>14 day money back guarantee</strong></>
    }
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

const Pricing = () => {
    const [selectedPlan, setSelectedPlan] = useState(2);

    return (
        <section className="pricing-section">
            <div className="container">


            <div className="pricing-container">

                {/* LEFT CONTENT */}
                <div className="pricing-content">
                    <h2>
                        How fast will you find
                        <span> your new rental home?</span>
                    </h2>

                    <p className="pricing-description">
                        Starting at just €16.65 per month, you can save time and
                        avoid the stress of searching for a rental property by
                        making sure you always respond on time.
                    </p>

                    <div className="pricing-features">
                        {features.map((feature, index) => (
                            <div className="pricing-feature" key={index}>
                                <div className="feature-icon">
                                    <img alt="" src={feature.icon}  />
                                </div>

                                <p>{feature.text}</p>
                            </div>
                        ))}
                    </div>

                    <a href="/pricing" className="common-btn pricing-link">
                        Pricing
                        <img alt="" src={arrow}  className="commonbtn-img" />
                    </a>
                </div>

                {/* RIGHT PLANS */}
                <div className="pricing-options">
                    {plans.map((plan) => (
                        <button
                            type="button"
                            key={plan.id}
                            onClick={() => setSelectedPlan(plan.id)}
                            className={`pricing-card ${selectedPlan === plan.id ? "selected-plan" : ""
                                }`}
                        >
                            {plan.badge && (
                                <span className="plan-badge">
                                    {plan.badge}
                                </span>
                            )}

                            <div className="plan-top">
                                <span className="plan-duration">
                                    {plan.duration}
                                </span>

                                <span className="plan-radio">
                                    {selectedPlan === plan.id && (
                                        <span />
                                    )}
                                </span>
                            </div>

                            <div className="plan-prices">
                                {plan.oldPrice && (
                                    <span className="old-price">
                                        {plan.oldPrice}
                                    </span>
                                )}

                                <strong>{plan.price}</strong>
                            </div>

                            <div className="plan-bottom">
                                <span className="plan-billing">
                                    {plan.billing}
                                </span>

                                {plan.saving && (
                                    <span className="plan-saving">
                                        {plan.saving}
                                    </span>
                                )}
                            </div>
                        </button>
                    ))}

                    <button className="common-btn start-rentslam-btn" type="button">
                        Start with RentSlam
                        <img alt="" src={arrow}  className="commombtn-img" />
                    </button>
                </div>
            </div>
            </div>
        </section>
    );
};

export default Pricing;
