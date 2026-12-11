
import React from "react";
import "./Reviews.css";

import google from "../../svgs/google.svg";
import star from "../../svgs/star.svg";
import arrow from "../../svgs/herosection/hero arrow.svg";
import arrowp from "../../svgs/reviews icon.svg";

import Googlerating from "../../svgs/googlerating";
import Starrating from "../../svgs/starrating";

const Reviews = ({
    trustpilotScore = "4.8",
    trustpilotStars = 4.1,
    googleScore = "4.7",
    googleStars = 4.7,
    reviewCount = 263,
    purpleArrow = false
}) => {

    const selectedArrow = purpleArrow ? arrowp : arrow;

    return (
        <div className="reviews-container">

            {/* TRUSTPILOT REVIEW */}
            <div className="reviews-trustpilot">
                <img alt="" src={star}  />

                <span className="reviews-trustpilot-title">
                    Trustpilot
                </span>

                <span>{trustpilotScore}</span>

                <Starrating rating={trustpilotStars} />

                <img alt="" src={selectedArrow}  />
            </div>

            {/* GOOGLE REVIEW */}
            <div className="reviews-google">
                <img alt="" src={google}  />

                <span>{googleScore}</span>

                <Googlerating grating={googleStars} />

                <span className="reviews-count">
                    {reviewCount} reviews
                </span>

                <img alt="" src={selectedArrow}  />
            </div>

        </div>
    );
};

export default Reviews;
