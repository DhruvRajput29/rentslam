import arrow from "../../svgs/Vector.svg";
import React from "react";
import "../../Styles/HomeComponents/Comparison.css";
import home from "../../svgs/comparison/home.svg"
import clock from "../../svgs/comparison/clock.svg"
import close from "../../svgs/comparison/close.svg"
import search from "../../svgs/comparison/seacrh.svg"
import message from "../../svgs/comparison/message.svg"
import whatsapp from "../../svgs/comparison/whatsapp.svg"
import { Link } from "react-router-dom";

const yourself = [
    "Manually browsing tons of rental websites",
    "Endless scrolling every day and always responding too late",
    "Never the first in finding new rental listings",
    "Not finding 80% of the rentals being advertised",
    "Months of stressful searching without success"
];

const rentslam = [
    "1000+ rental sites automatically scanned for you",
    "Always be the first to respond without searching",
    "Receive every new rental property within 30 seconds",
    "Receive the best matches 24/7 via Email & WhatsApp",
    "Rent your new home within six weeks on average"
];

const ComparisonSection = () => {
    return (
        <section className="comparison-section">
            <div className="container">


            <div className="comparison-container">

                <div className="comparison-heading">
                    <h2>Do it yourself vs RentSlam</h2>
                    <p>
                        RentSlam searches all reliable rental sites 24/7 with AI.
                        Whenever a new rental comes online, you will then receive
                        it within 30 seconds. This way you have a better chance of
                        getting invited to viewings and a greater chance of renting
                        the house.
                    </p>
                </div>

                <div className="comparison-cards">

                    {/* YOURSELF CARD */}
                    <div className="comparison-card yourself-card">
                        <h3>Finding a house yourself</h3>

                        {yourself.map((item, index) => (
                            <div className="comparison-item" key={index}>
                                <img alt="" src={close} className="comparison-icon"  />
                                <p>{item}</p>
                            </div>
                        ))}
                    </div>

                    {/* RENTSLAM CARD */}
                    {/* RENTSLAM CARD */}
                    <div className="comparison-card rentslam-card">
                        <h3>Finding a house with RentSlam</h3>

                        {rentslam.map((item, index) => {
                            const icons = [search, message, clock, whatsapp, home];

                            return (
                                <div className="comparison-item" key={index}>
                                    <img alt=""
                                        src={icons[index]}
                                        
                                        className="comparison-icon"
                                    />
                                    <p>{item}</p>
                                </div>
                            );
                        })}
                    </div>

                </div>
                
                <Link className="common-btn comparison-button" to="/pricing" >
                    <p>Pricing </p>
                    <img alt="" src={arrow} className="commonbtn-img"  />
                </Link>
            </div>
            </div>
        </section>
    );
};

export default ComparisonSection;
