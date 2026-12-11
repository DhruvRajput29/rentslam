
import { useState } from "react";
import "../../Styles/CityoverviewComponents/CityOverviewFirst.css";

import img from "../../images/knowledgebase components/Image (1).webp";
import arrow from "../../svgs/CityOverviewComponents/Link.svg";

// CITY DATA
const cityData = [
    { id: 1, img, name: "Amsterdam", province: "North Holland" },
    { id: 2, img, name: "Amsterdam", province: "North Holland" },
    { id: 3, img, name: "Amsterdam", province: "North Holland" },
    { id: 4, img, name: "Amsterdam", province: "North Holland" },
    { id: 5, img, name: "Amsterdam", province: "North Holland" },
    { id: 6, img, name: "Amsterdam", province: "North Holland" },
    { id: 7, img, name: "Amsterdam", province: "North Holland" },
    { id: 8, img, name: "Amsterdam", province: "North Holland" },
    { id: 9, img, name: "Amsterdam", province: "North Holland" }
];

const provinces = [
    "All Provinces",
    "North Holland"
];

const CityOverviewFirst = () => {

    const [searchCity, setSearchCity] = useState("");
    const [selectedProvince, setSelectedProvince] = useState("All Provinces");

    // FILTER CITIES
    const filteredCities = cityData.filter((city) => {
        const matchesSearch = city.name
            .toLowerCase()
            .includes(searchCity.toLowerCase());

        const matchesProvince =
            selectedProvince === "All Provinces" ||
            city.province === selectedProvince;

        return matchesSearch && matchesProvince;
    });

    return (
        <section className="CityOverviewFirst">
            <div className="container">
                <div className="Cityoverviewfirstmain">

                    {/* TOP HEADING */}
                    <div className="Cityoverviewfirstmaintop">
                        <h1>
                            RentSlam <span>Cities</span>
                        </h1>

                        <p>
                            RentSlam works throughout the Netherlands.
                            Choose a city below to read more about how
                            to find housing in that city, how many are
                            available, how long it takes and more.
                        </p>
                    </div>

                    {/* SEARCH AND FILTER */}
                    <div className="Cityoverviewfirstmainfilter">

                        <div className="Cityoverviewsearch">
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchCity}
                                onChange={(e) =>
                                    setSearchCity(e.target.value)
                                }
                            />

                            <button
                                type="button"
                                aria-label="Search"
                            >
                                <i className="fa fa-search"></i>
                            </button>
                        </div>

                        <select
                            className="Cityoverviewprovince"
                            value={selectedProvince}
                            onChange={(e) =>
                                setSelectedProvince(e.target.value)
                            }
                        >
                            {provinces.map((province) => (
                                <option
                                    key={province}
                                    value={province}
                                >
                                    {province === "All Provinces"
                                        ? "Province"
                                        : province}
                                </option>
                            ))}
                        </select>

                    </div>

                    {/* CITY CARDS */}
                    <div className="Cityoverviewfirstcards">

                        {filteredCities.map((city) => (
                            <div
                                className="Cityoverviewcard"
                                key={city.id}
                            >

                                <div className="Cityoverviewcardimage">
                                    <img 
                                        src={city.img}
                                        alt={`${city.name} city`}
                                    />
                                </div>

                                <div className="Cityoverviewcardcontent">
                                    <h3>{city.name}</h3>

                                    <button
                                        type="button"
                                        aria-label={`View ${city.name}`}
                                    >
                                        <img alt="" src={arrow}  />
                                    </button>
                                </div>

                            </div>
                        ))}

                        {filteredCities.length === 0 && (
                            <p className="Cityoverviewempty">
                                No cities found.
                            </p>
                        )}

                    </div>

                    {/* PAGINATION */}
                    <div className="Cityoverviewpagination">

                        <button type="button" disabled>
                            ‹
                        </button>

                        <button
                            type="button"
                            className="active"
                        >
                            1
                        </button>

                        <button type="button">2</button>
                        <button type="button">3</button>

                        <span>...</span>

                        <button type="button">50</button>

                        <button type="button">
                            ›
                        </button>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default CityOverviewFirst;
