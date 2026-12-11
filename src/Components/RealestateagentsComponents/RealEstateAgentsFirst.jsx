import "../../Styles/RealestateagentsComponents/RealEstateAgentsFirst.css"
import arrow from "../../svgs/Vector.svg"

const RealEstateAgentsFirst = () => {

    const details = [
        {
            title: "Rental agent",
            description: "RentSlam makes renting a home without an agent much easier. But rental agents can really still do a lot for you. Especially if you have little time to do it yourself.",
            path: ""
        },
        {
            title: "Letting agent",
            description: "You can of course offer your house for rent via RentSlam. But if you prefer the knowledge and skills of a letting agent, we can help you with that too.",
            path: ""
        },
        {
            title: "Real estate agent",
            description: "Are you a real estate agent? RentSlam can help you work more efficiently with tools that make it easier and cheaper to help your clients find a home or tenant.",
            path: ""
        },
    ]

    return (
        <>
            <section className="Realestateagentsfirstsection">
                <div className="container">

                    <div className="Realestateagentsfirstmain">

                        <div className="Realestateagentsfirsttop">
                            <h1>Real estate <span>agents</span></h1>

                            <p>
                                Real estate agents, rental agents, letting agents.... How can RentSlam help and what can you expect.
                            </p>
                        </div>

                        <div className="Realestateagentsfirstcards">

                            {details.map((detail, index) => (
                                <div className="Realestateagentsfirstbottam" key={index}>
                                    <div>

                                    <h2>{detail.title}</h2>
                                    </div>
                                    <div  >

                                    <p>{detail.description}</p>

                                    <button className="common-btn" >
                                        <span>Read more</span>
                                        <img alt="" src={arrow}  className="commonbtn-img" />
                                    </button>
                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}

export default RealEstateAgentsFirst
