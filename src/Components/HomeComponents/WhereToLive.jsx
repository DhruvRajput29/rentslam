import arrow from "../../svgs/Vector.svg"
import "../../Styles/HomeComponents/WhereToLive.css";
import livingImage from "../../images/wheretolive.webp";

const WhereToLive = () => {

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

                    <form className="city-form">
                        <input
                            type="text"
                            placeholder="City"
                            className="inputbox"
                            required
                        />
                        <button type="submit" className="input-btn" >
                            <span>
                            Start now!
                            </span>
                            <img alt="" src={arrow}  className="inputbtn-img" />
                        </button>
                    </form>

                </div>

                <div className="where-image">
                    <img  src={livingImage} alt="People enjoying their new home" />
                </div>
            </div>
            </div>
        </section>
    );
};

export default WhereToLive;
