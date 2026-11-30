
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

import logo from "../svgs/logo.svg";
import arrow from "../svgs/Vector.svg";

const countries = [
    // { name: "Netherlands", flag: "🇳🇱", code: "+31" },
    { name: "India", flag: "🇮🇳", code: "+91" },
    { name: "United States", flag: "🇺🇸", code: "+1" },
    { name: "United Kingdom", flag: "🇬🇧", code: "+44" },
    { name: "Germany", flag: "🇩🇪", code: "+49" },
    { name: "France", flag: "🇫🇷", code: "+33" },
    { name: "Canada", flag: "🇨🇦", code: "+1" },
    { name: "Australia", flag: "🇦🇺", code: "+61" }
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [countryOpen, setCountryOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(countries[0]);

    const navLinks = [
        { name: "Home", link: "/" },
        { name: "How it works", link: "/how-it-works" },
        { name: "Pricing", link: "/pricing" },
        { name: "Real estate agents", link: "/real-estate-agents" }
    ];

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">

            {/* LOGO */}
            <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
                <img src={logo} alt="RentSlam Logo" />
            </NavLink>

            {/* NAVIGATION LINKS */}
            <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
                {navLinks.map((item) => (
                    <NavLink
                        to={item.link}
                        key={item.name}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            isActive ? "active-link" : ""
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}

                {/* MOBILE ACTIONS */}
                <div className="mobile-actions">
                    <NavLink to="/login" onClick={closeMenu}>
                        Log In
                    </NavLink>

                    <NavLink
                        to="/pricing"
                        className="start-btn"
                        onClick={closeMenu}
                    >
                        Start now <span>↗</span>
                    </NavLink>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="navbar-actions">

                <NavLink to="/login" className="login-btn">
                    Log In
                </NavLink>

                {/* COUNTRY SELECTOR */}
                <div className="country-selector">

                    <button
                        type="button"
                        className="country-selected"
                        onClick={() => setCountryOpen(!countryOpen)}
                        aria-label="Select country"
                        aria-expanded={countryOpen}
                    >
                        <span className="selected-flag">
                            {selectedCountry.flag}
                        </span>

                        <span className="country-arrow">▼</span>
                    </button>

                    {countryOpen && (
                        <div className="country-dropdown">
                            {countries.map((country) => (
                                <button
                                    type="button"
                                    key={country.name}
                                    className="country-option"
                                    onClick={() => {
                                        setSelectedCountry(country);
                                        setCountryOpen(false);
                                    }}
                                >
                                    <span className="country-option-flag">
                                        {country.flag}
                                    </span>

                                    <span className="country-option-name">
                                        {country.name}
                                    </span>

                                    <span className="country-option-code">
                                        {country.code}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}

                </div>

                <NavLink to="/pricing" className="start-btn">
                    <span>Start now</span>
                    <img src={arrow} alt="" />
                </NavLink>

            </div>

            {/* HAMBURGER */}
            <button
                className={`menu-toggle ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

        </nav>
    );
};

export default Navbar;
