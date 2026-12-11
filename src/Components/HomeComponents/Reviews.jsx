
import "../../Styles/HomeComponents/Reviews.css";
import star from "../../svgs/star.svg";
import google from "../../svgs/google.svg";
import reviewicon from "../../svgs/reviews icon.svg";
import Starrating from "../../svgs/starrating";
import Googlerating from "../../svgs/googlerating";

const reviews = [
    {
        name: "Kevin Martin",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.",
        star:"★★★★★"
    },
    {
        name: "Marvin Kinney",
        text: "Our visual designer lets you drag and drop your own way to custom apps for both of keep desktop, mobile & also tab.",
        star:"★★★★★"
    },
    {
        name: "Theresa Rion",
        text: "Our visual designer lets you drag and drop your own way to custom apps for both of keep desktop, mobile & also tab.",
        star:"★★★★★"
    },
    {
        name: "Daniel Russell",
        text: "Our visual designer lets you drag and drop your own way to custom apps for both of keep desktop, mobile & also tab.",
        star:"★★★★★"
    }
];

const Reviews = () => {
    return (
        <section className="reviews-section">
            <div className="container">


            <div className="reviews-container">

                {/* LEFT SIDE */}
                <div className="left-container">
                    <h1>
                        The best for <span>8 years!</span>
                    </h1>

                    <p>
                        Read how so many people have already been successful
                        in finding a rental property with RentSlam.
                    </p>

                    {/* TRUSTPILOT */}
                    <div className="rating-row trustpilot-row">
                        <img  src={star} alt="Trustpilot" className="trustpilot-icon" />

                        <h2>Trustpilot</h2>
                        <span className="rating-number">4.8</span>

                        <div className="trustpilot-stars">
                            <Starrating rating={4.8} />
                        </div>

                        <img  src={reviewicon} className="reviewicon" alt="reviewicon" />
                    </div>

                    {/* GOOGLE */}
                    <div className="rating-row google-row">
                        <img  src={google} alt="Google" className="google-icon" />

                        <span className="rating-number">4.7</span>

                        <Googlerating rating={4.8} />

                        <span className="review-count">263 reviews</span>

                        <img  src={reviewicon} className="reviewicon" alt="reviewicon" />
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="right-container">
                    {reviews.map((review, index) => (
                        <div className="review-card" key={index}>
                            <div className="review-stars">
                                {review.star}
                            </div>

                            <p className="review-text">
                                “{review.text}”
                            </p>

                            <div className="review-author">
                                <img  src={google} alt="Google" />
                                <h3>{review.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        </section>
    );
};

export default Reviews;
