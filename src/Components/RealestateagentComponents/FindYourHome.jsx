
import "../../Styles/RealestateagentComponents/FindYourHome.css";

import link from "../../svgs/RealestateagentPage/Link.svg";
import link1 from "../../svgs/RealestateagentPage/Link-1.svg";
import link2 from "../../svgs/RealestateagentPage/Link-2.svg";
import link3 from "../../svgs/RealestateagentPage/Link-3.svg";
import link4 from "../../svgs/RealestateagentPage/Link-4.svg";
import link5 from "../../svgs/RealestateagentPage/Link-5.svg";
import link6 from "../../svgs/RealestateagentPage/Link-6.svg";
import link7 from "../../svgs/RealestateagentPage/Link-7.svg";
import link8 from "../../svgs/RealestateagentPage/Link-8.svg";
import link9 from "../../svgs/RealestateagentPage/Link-9.svg";
import link10 from "../../svgs/RealestateagentPage/Link-10.svg";
import link11 from "../../svgs/RealestateagentPage/Link-11.svg";
import link12 from "../../svgs/RealestateagentPage/Link-12.svg";
import link13 from "../../svgs/RealestateagentPage/Link-13.svg";
import link14 from "../../svgs/RealestateagentPage/Link-14.svg";
import link15 from "../../svgs/RealestateagentPage/Link-15.svg";

import arrow from "../../svgs/Vector.svg";

const FindYourHome = () => {

    const realEstateAgentFeatures = [
        {
            icon: link8,
            title: <><strong>Checking your wishes</strong> against the offers on the market</>
        },
        {
            icon: link9,
            title: <><strong>Access to rentals</strong> that do not come on the market</>
        },
        {
            icon: link10,
            title: <>Schedule <strong>viewings before others</strong> find the listings</>
        },
        {
            icon: link11,
            title: <><strong>Saving you</strong> from making mistakes during the rental process</>
        },
        {
            icon: link12,
            title: <><strong>Making offers</strong> and negotiating in your best interest</>
        },
        {
            icon: link13,
            title: <>Checking your rental agreement thoroughly</>
        },
        {
            icon: link14,
            title: <>Helping you with the check-in and check-out inspection</>
        },
        {
            icon: link15,
            title: <>Arrange connections for utilities</>
        }
    ];

    const rentSlamFeatures = [
        {
            icon: link,
            title: <>4 personal search bots as your own real estate agent</>
        },
        {
            icon: link1,
            title: <>Your search bots scan rental websites more than 1,000 times a day</>
        },
        {
            icon: link2,
            title: <>Receive every rental property 24/7 via email and WhatsApp</>
        },
        {
            icon: link3,
            title: <>See rental properties before others find them</>
        },
        {
            icon: link4,
            title: <>Respond as soon as new properties come online</>
        },
        {
            icon: link5,
            title: <>Receive many more invitations to viewings</>
        },
        {
            icon: link6,
            title: <>Don't pay commission when you rent a property</>
        },
        {
            icon: link7,
            title: <>14 days money back guarantee</>
        }
    ];

    return (
        <section className="findhome-section">
            <div className="container">

                <div className="findhome-main">

                    {/* SECTION HEADER */}
                    <div className="findhome-header">
                        <h1>Find your home</h1>

                        <p>
                            Find your new rental home yourself with RentSlam or outsource
                            it all to one of our rental agents. Choose what suits you best.
                        </p>
                    </div>

                    {/* COMPARISON CARDS */}
                    <div className="findhome-cards">

                        {/* REAL ESTATE AGENT */}
                        <div className="findhome-card findhome-agent-card">

                            <h2>Real estate agent</h2>

                            <div className="findhome-feature-list">
                                {realEstateAgentFeatures.map((detail, index) => (
                                    <div className="findhome-feature" key={index}>
                                        <img alt="" src={detail.icon}  />
                                        <p>{detail.title}</p>
                                    </div>
                                ))}
                            </div>

                            <button className="common-btn findhome-button">
                                <span>Get me an agent</span>
                                <img alt="" src={arrow}  className="commonbtn-img" />
                            </button>

                        </div>

                        {/* RENTSLAM */}
                        <div className="findhome-card findhome-rentslam-card">

                            <h2>RentSlam</h2>

                            <div className="findhome-feature-list">
                                {rentSlamFeatures.map((detail, index) => (
                                    <div className="findhome-feature" key={index}>
                                        <img alt="" src={detail.icon}  />
                                        <p>{detail.title}</p>
                                    </div>
                                ))}
                            </div>

                            <button className="common-btn findhome-button">
                                <span>Start with RentSlam</span>
                                <img alt="" src={arrow}  className="commonbtn-img" />
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default FindYourHome;
