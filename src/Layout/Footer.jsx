
import React from "react";
import { NavLink } from "react-router-dom";
import "./Footer.css";

import logo from "../svgs/logo.svg";
import instagram from "../svgs/instagram.svg";
import youtube from "../svgs/youtube.svg";

const Footer = () => {
    const navigation = [
        { name: "How it works", link: "/how-it-works" },
        { name: "Pricing", link: "/pricing" },
        { name: "Knowledge base", link: "/knowledgebase" },
        { name: "About us", link: "/about-us" },
        { name: "Rent out your place", link: "/rent-out-your-place" },
        { name: "City overview", link: "/cityoverview" },
        { name: "City", link: "/city" },
        { name: "Testimonials", link: "/testimonals" }
    ];
    
    const services = [
        { name: "Real estate agents", link: "/real-estate-agents" },
        { name: "Real estate agent", link: "/real-estate-agent" },
        { name: "Rental agent", link: "/rental-agent" },
        { name: "Letting agent", link: "/letting-agent" },
        { name: "FAQ", link: "/faq" },
        { name: "Article", link: "/article" },
        { name: "Contact", link: "/contact" }
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-container">

                    {/* TOP FOOTER */}
                    <div className="footer-top">

                        {/* LOGO */}
                        <div className="footer-brand">
                            <NavLink to="#home">
                                <img  src={logo} width="152" height="25" alt="RentSlam" />
                            </NavLink>
                        </div>

                        {/* NAVIGATION */}
                        <div className="footer-navigation">
                            <h3>Navigation</h3>

                            <div className="footer-link-columns">
                                <div>
                                    {navigation.map((item, index) => (
                                        <NavLink to={item.link} key={index}>
                                            {item.name}
                                        </NavLink>
                                    ))}
                                </div>

                                <div>
                                    {services.map((item, index) => (
                                        <NavLink to={item.link} key={index}>
                                            {item.name}
                                        </NavLink>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* SOCIAL LINKS */}
                        <div className="footer-social">
                            <h3>Follow us</h3>

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <img alt="" src={instagram}  />
                                Instagram
                            </a>

                            <a
                                href="https://www.youtube.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <img alt="" src={youtube}  />
                                YouTube
                            </a>
                        </div>

                    </div>

                    {/* BOTTOM FOOTER */}
                    <div className="footer-bottom">

                        <p>© 2024 RentSlam. All rights reserved.</p>

                        <div className="footer-legal">
                            <NavLink to="/privacy-policy">
                                Privacy Policy
                            </NavLink>

                            <NavLink to="/terms">
                                Terms of Service
                            </NavLink>

                            <NavLink to="/cookies">
                                Cookies Settings
                            </NavLink>
                        </div>

                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
