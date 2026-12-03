
import React from "react";
import "../../Styles/RealestateagentComponents/RentalAgentForm.css";

const RentalAgentForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form submitted successfully!");
    };

    return (
        <section className="rental-agent-form-section">
            <div className="rental-agent-form-container">

                <form
                    className="rental-agent-form"
                    onSubmit={handleSubmit}
                >

                    {/* Form Header */}
                    <div className="rental-agent-form-header">
                        <h1>Rental Agent</h1>
                        <p>
                            Fill in your contact details and housing preferences below.
                        </p>
                    </div>

                    {/* Name */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="fullName">
                            Name<span>*</span>
                        </label>
                        <small>First and last name</small>

                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            required
                        />
                    </div>

                    {/* Phone Number */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="phone">
                            Phone number<span>*</span>
                        </label>

                        <div className="rental-agent-phone-fields">
                            <select
                                name="countryCode"
                                defaultValue="+31"
                            >
                                <option value="+31">🇳🇱 +31</option>
                                <option value="+91">🇮🇳 +91</option>
                                <option value="+44">🇬🇧 +44</option>
                                <option value="+1">🇺🇸 +1</option>
                                <option value="+49">🇩🇪 +49</option>
                            </select>

                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="(123) 123 4567"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="email">
                            Email address<span>*</span>
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                        />
                    </div>

                    {/* Location */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="location">
                            Where would you like to live?
                        </label>
                        <small>Enter your preferred cities.</small>

                        <input
                            type="text"
                            id="location"
                            name="location"
                        />
                    </div>

                    {/* Household Composition */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="family">
                            Household composition<span>*</span>
                        </label>
                        <small>How many people will be living there?</small>

                        <select
                            id="family"
                            name="family"
                            required
                            defaultValue=""
                        >
                            <option value="" disabled></option>
                            <option value="1">1 person</option>
                            <option value="2">2 people</option>
                            <option value="3">3 people</option>
                            <option value="4">4 people</option>
                            <option value="5+">5 or more people</option>
                        </select>
                    </div>

                    {/* Bedrooms */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="bedrooms">
                            Number of bedrooms<span>*</span>
                        </label>
                        <small>Select the minimum number of bedrooms.</small>

                        <select
                            id="bedrooms"
                            name="bedrooms"
                            required
                            defaultValue=""
                        >
                            <option value="" disabled></option>
                            <option value="1">1 bedroom</option>
                            <option value="2">2 bedrooms</option>
                            <option value="3">3 bedrooms</option>
                            <option value="4">4 bedrooms</option>
                            <option value="5">5 or more bedrooms</option>
                        </select>
                    </div>

                    {/* Maximum Rent */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="rent">
                            Maximum rent<span>*</span>
                        </label>
                        <small>What is your maximum monthly rent in €/month?</small>

                        <select
                            id="rent"
                            name="rent"
                            required
                            defaultValue=""
                        >
                            <option value="" disabled></option>
                            <option value="1000">Up to €1,000</option>
                            <option value="1500">Up to €1,500</option>
                            <option value="2000">Up to €2,000</option>
                            <option value="2500">Up to €2,500</option>
                            <option value="3000">Up to €3,000</option>
                            <option value="3000+">More than €3,000</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="rental-agent-form-group">
                        <label htmlFor="description">
                            Describe your ideal home<span>*</span>
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            rows="5"
                            required
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="rental-agent-submit-button"
                    >
                        Submit Request
                    </button>

                </form>
            </div>
        </section>
    );
};

export default RentalAgentForm;
