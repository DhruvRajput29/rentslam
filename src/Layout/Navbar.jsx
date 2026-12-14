import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

import logo from "../svgs/logo.svg";
import arrow from "../svgs/Vector.svg";
import GoogleTranslate from "../Components/CommonComponents/GoogleTranslate";

const countries = [
    { name: "India", flag: "🇮🇳", code: "+91" },
    { name: "United States", flag: "🇺🇸", code: "+1" },
    { name: "United Kingdom", flag: "🇬🇧", code: "+44" },
    { name: "Germany", flag: "🇩🇪", code: "+49" },
    { name: "France", flag: "🇫🇷", code: "+33" },
    { name: "Canada", flag: "🇨🇦", code: "+1" },
    { name: "Australia", flag: "🇦🇺", code: "+61" },
    { name: "New Zealand", flag: "🇳🇿", code: "+64" },
    { name: "Netherlands", flag: "🇳🇱", code: "+31" },
    { name: "Spain", flag: "🇪🇸", code: "+34" },
    { name: "Italy", flag: "🇮🇹", code: "+39" }
];

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [countryOpen, setCountryOpen] = useState(false);

    const [selectedCountry, setSelectedCountry] = useState(countries[0]);

    const closeMenu = () => {
        setMenuOpen(false);
        setCountryOpen(false);
    };

    // COUNTRY SELECTION ONLY
    const handleCountryChange = (country) => {
        setSelectedCountry(country);
        setCountryOpen(false);
        setMenuOpen(false);
    };

    // COUNTRY SELECTOR
    const CountrySelector = () => (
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
                            onClick={() => handleCountryChange(country)}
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
    );

    const navLinks = [
        { name: "Home", link: "/" },
        { name: "How It Works", link: "/how-it-works" },
        { name: "Pricing", link: "/pricing" },
        { name: "Real Estate Agents", link: "/real-estate-agents" }
    ];

    return (
        <nav className="navbar">

            {/* LOGO */}
            <NavLink
                to="/"
                className="navbar-logo"
                onClick={closeMenu}
            >
                <img  src={logo} width="152" height="25" alt="RentSlam Logo" />
            </NavLink>

            {/* NAVIGATION LINKS */}
            <div className={`navbar-links ${menuOpen ? "active" : ""}`}>

                {navLinks.map((item) => (
                    <NavLink
                        to={item.link}
                        key={item.link}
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
                        Login
                    </NavLink>

                    <NavLink
                        to="/pricing"
                        className="common-btn start-btn"
                        onClick={closeMenu}
                    >
                        <span>Start Now</span>
                        <img alt="" src={arrow} width="10" height="10"  />
                    </NavLink>

                    <CountrySelector />

                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="navbar-actions">

                <NavLink
                    to="/login"
                    className="login-btn"
                    onClick={closeMenu}
                >
                    Login
                </NavLink>

                <CountrySelector />

                <NavLink
                    to="/pricing"
                    className="common-btn start-btn"
                    onClick={closeMenu}
                >
                    <span>Start Now</span>

                    <img alt=""
                        src={arrow} width="10" height="10"
                        className="commonbtn-img"
                        
                    />
                </NavLink>

            <GoogleTranslate/>
            </div>

            {/* HAMBURGER */}
            <button
                type="button"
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
