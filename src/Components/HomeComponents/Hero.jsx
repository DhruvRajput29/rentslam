
import React, { useState } from "react";

import Heroslider from "./HeroSlider.jsx";
import Reviews from "../CommonComponents/Reviews";
import bgimg from "../../images/hero-section.webp"
import "../../Styles/HomeComponents/Hero.css";

import arrow from "../../svgs/Vector.svg";
import clock from "../../svgs/herosection/clock1.svg";
import medal from "../../svgs/herosection/medal.svg";
import whatsapp from "../../svgs/herosection/whatsapp1.svg";


const Hero = () => {
    const [city, setCity] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();

        if (!city.trim()) return;

        // Add your city search functionality here.
    };

    return (
        <section className="hero-section" id="home">
            <div className="container">
                <div className="hero-container">

                    {/* LEFT CONTENT */}
                    <div className="hero-content">

                        <h1>
                            Find your rental home
                            <br />
                            in <span>The Netherlands</span>
                        </h1>

                        <p className="hero-description">
                            Since 2016, RentSlam has helped tens of thousands
                            of people to find a rental home in this overheated
                            housing market.
                        </p>

                        {/* BENEFITS */}
                        <div className="hero-benefits">

                            <div className="benefit">
                                <img alt="" src={clock}  />

                                <p>
                                    Receive{" "}
                                    <b>all matching rental properties</b>{" "}
                                    within 30 seconds
                                </p>
                            </div>

                            <div className="benefit">
                                <img alt="" src={medal}  />

                                <p>
                                    With <b>1000+ rental sites,</b> the largest
                                    selection in the Netherlands
                                </p>
                            </div>

                            <div className="benefit">
                                <img alt="" src={whatsapp}  />

                                <p>
                                    Be the first to respond using RentSlam
                                    and <b>rent your home faster</b>
                                </p>
                            </div>

                        </div>

                        {/* REVIEWS COMPONENT */}
                        <Reviews
                            trustpilotScore="4.8"
                            trustpilotStars={4.8}
                            googleScore="4.7"
                            googleStars={4.7}
                        />

                        {/* CITY SEARCH */}
                        <div className="hero-search">

                            <h3>Where do you want to live?</h3>


                            <form className="search-form" onSubmit={handleSearch}>
                                <input
                                    type="text"
                                    className="inputbox"
                                    placeholder="City"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    aria-label="Enter your city"
                                    required
                                />

                                <button type="submit" className="input-btn">
                                    <span>Start now</span>

                                    <img alt=""
                                        src={arrow}
                                        width="10"
                                        height="10"
                                        
                                        className="inputbtn-img"
                                    />
                                </button>
                            </form>


                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="hero-visual">

                        <img 
                            className="hero-main-image"
                            src={bgimg}
                            width="484"
                            height="575"
                            fetchPriority="high"
                            alt="Rental living room"
                        />

                        {/* TESTIMONIAL SLIDER */}
                        <Heroslider />

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
