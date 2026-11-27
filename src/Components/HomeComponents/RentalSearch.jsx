
import React, { useState } from "react";
import "../../Styles/HomeComponents/Rentalsearch.css";

// Replace this path with your actual background image
import background from "../../images/rental-background.png";
import arrow from "../../svgs/Vector.svg"

const Rentalsearch = () => {
    const [city, setCity] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();

        if (!city.trim()) {
            return;
        }

        console.log("Selected city:", city);
        // Connect your search functionality here
    };

    return (
        <section
            className="rental-search-section"
            style={{ backgroundImage: `url(${background})` }}
        >
            <div className="container">


            <div className="rental-search-overlay"></div>

            <div className="rental-search-card">
                <h2>Find your perfect rental home today!</h2>

                <form onSubmit={handleSearch}>
                    <label htmlFor="rental-city">
                        WHERE DO YOU WANT TO LIVE?
                    </label>

                    <div className="rental-search-input">
                        <input
                            type="text"
                            id="rental-city"
                            placeholder="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />

                        <button type="submit">
                            <span>
                            Start now!
                            </span>
                            <img src={arrow} alt="" />
                        </button>
                    </div>
                </form>
            </div>
            </div>
        </section>
    );
};

export default Rentalsearch;
