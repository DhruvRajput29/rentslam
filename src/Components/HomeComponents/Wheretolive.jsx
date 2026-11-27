import arrow from "../../svgs/Vector.svg"
import React, { useState } from "react";
import "../../Styles/HomeComponents/Wheretolive.css";
import livingImage from "../../images/wheretolive.png";

const Wheretolive = () => {
    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!city.trim()) {
            alert("Please enter your city");
            return;
        }

        console.log("Selected city:", city);
    };

    return (
        <section className="where-section">
            <div className="container">


            <div className="where-container">

                <div className="where-content">

                    <h2>
                        Where do you want to <span>live?</span>
                    </h2>

                    <p>
                        Experience the power of RentSlam now. Choose the cities
                        where you want to live and start filling out your search
                        profile. Before you know it, you have rented your dream home.
                    </p>

                    <h3>Where are you going to rent</h3>

                    <form className="city-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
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
                    </form>

                </div>

                <div className="where-image">
                    <img src={livingImage} alt="People enjoying their new home" />
                </div>
            </div>
            </div>
        </section>
    );
};

export default Wheretolive;
