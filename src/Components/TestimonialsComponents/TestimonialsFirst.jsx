
import "../../Styles/TestimonialsComponents/TestimonialsFirst.css";
import Reviews from "../CommonComponents/Reviews";

const TestimonialsFirst = () => {
    return (
        <section className="Testimonalsfirstsection">
            <div className="container">
                <div className="Testimonalsfirstmain">
                    <div className="Testimonalsfirstmaintop">
                        <h1>Testimonials</h1>

                        <p>
                            Read the experience of those who went before you.
                            Click on the links to see their independent
                            reviews on Trustpilot or on Google reviews.
                        </p>

                        <Reviews
                            trustpilotScore="4.8"
                            trustpilotStars={4.8}
                            googleScore="4.7"
                            googleStars={4.7}
                            purpleArrow={true}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsFirst;
