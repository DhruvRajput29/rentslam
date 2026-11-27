
import React, { useState } from "react";
import Heroslider from "./Heroslider";
import "../../Styles/HomeComponents/Hero.css";
import google from "../../svgs/google.svg"
import star from "../../svgs/star.svg"
import arrow from "../../svgs/Vector.svg"
import clock from "../../svgs/herosection/clock1.svg"
import medal from "../../svgs/herosection/medal.svg"
import whatsapp from "../../svgs/herosection/whatsapp1.svg"
import arroww from "../../svgs/herosection/hero arrow.svg"

import herosection from "../../images/hero-section.png"
import Googlerating from "../../svgs/googlerating";
import Starrating from "../../svgs/starrating";




const Hero = () => {

    const [city, setCity] = useState("");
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
                            <img src={clock} alt="" />
                            <p>
                                Receive <b> all matching rental properties
                                </b>within 30 seconds
                            </p>
                        </div>

                        <div className="benefit">
                            <img src={medal} alt="" />
                            <p>
                                With <b> 1000+ rental sites,</b> the largest
                                selection in the Netherlands
                            </p>
                        </div>

                        <div className="benefit">
                            <img src={whatsapp} alt="" />
                            <p>
                                Be the first to respond using RentSlam
                                and <b> rent your home faster</b>
                            </p>
                        </div>

                    </div>

                    {/* TRUSTPILOT */}

                    <div className="trustpilot">

    {/* TRUSTPILOT REVIEW */}
    <div className="trustpilot-review">
        <img src={star} alt="Trustpilot" />
        <span className="Trustpilot-title">Trustpilot</span>
        <span>4.8</span>
        <Starrating rating={4.1} />
        <img src={arroww} alt="" />
    </div>

    {/* GOOGLE REVIEW */}
    <div className="google-review">
        <img src={google} alt="Google" />
        <span>4.7</span>
        <Googlerating grating={4.7} />
        <img src={arroww} alt="" />
    </div>

</div>

                    {/* LOCATION SEARCH */}

                    <div className="hero-search">

                        <h3>Where do you want to live?</h3>

                        <form className="search-form" onSubmit={(e) => e.preventDefault()}>

                            <input
                                type="text"
                                placeholder="City"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            />

                            <button type="submit">
                                <span>
                                Start now 
                                </span>
                                <img src={arrow} alt="" />
                            </button>

                        </form>

                    </div>

                </div>


                {/* RIGHT IMAGE SECTION */}

                <div className="hero-visual">

                    <img
                        className="hero-main-image"
                        src={herosection}
                        alt="Beautiful rental living room"
                    />

                    {/* TESTIMONIAL CARD */}
                        <Heroslider/>


                </div>

            </div>
        </div>

        </section>
    );
};

export default Hero;
