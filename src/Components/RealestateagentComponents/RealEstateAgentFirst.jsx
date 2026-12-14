
import first from "../../svgs/RealestateagentPage/Content.svg";
import second from "../../svgs/RealestateagentPage/Content-1.svg";
import third from "../../svgs/RealestateagentPage/Content-2.svg";
import fourth from "../../svgs/RealestateagentPage/Content-3.svg";

import bgimg from "../../images/RealestateagentPage/Image (1).optimized.webp";

import "../../Styles/RealestateagentComponents/RealEstateAgentFirst.css";

const RealEstateAgentFirst = () => {

    const details = [
        {
            icon: first,
            title: "Receive all rentals"
        },
        {
            icon: second,
            title: "Checking the contract"
        },
        {
            icon: third,
            title: "Arrange viewings"
        },
        {
            icon: fourth,
            title: "Verify the owner"
        }
    ];

    return (
        <section className="real-estate-agent-section">
            <div className="container">

                <div className="real-estate-agent-main">

                    {/* LEFT CONTENT */}
                    <div className="real-estate-agent-content">

                        {/* Heading and paragraphs */}
                        <div className="real-estate-agent-text">

                            <h1>Real estate agent</h1>

                            <p>
                                Of course, as a tenant, you can use RentSlam to rent a new home.
                                You are then, in effect, your own real estate agent. You get all
                                the properties sent to you without searching. But what if you
                                don't have time at all to respond to all those home listings,
                                or you might find it too exciting to sign a lease without a
                                real estate agent by your side?
                            </p>

                            <p>
                                Rental agents can help you with more than you think. From
                                figuring out what kind of house and neighborhood best suits
                                you to the budget and maximum rent you can afford. Yes, you
                                have to pay for it, of course, but you get value for money
                                when you use the right rental agent.
                            </p>

                        </div>

                        {/* Feature items */}
                        <div className="real-estate-agent-features">

                            {details.map((detail, index) => (
                                <div
                                    className="real-estate-agent-feature"
                                    key={index}
                                >
                                    <img alt="" src={detail.icon}  />
                                    <p>{detail.title}</p>
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="real-estate-agent-image">
                        <img 
                            src={bgimg}
                            alt="Real estate agents meeting"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
};

export default RealEstateAgentFirst;
