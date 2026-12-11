
import "../../Styles/AboutComponents/Manifesto.css"

import icon1 from '../../svgs/AboutPage/icon1.svg'
import icon2 from '../../svgs/AboutPage/icon2.svg'
import icon3 from '../../svgs/AboutPage/icon3.svg'
import icon4 from '../../svgs/AboutPage/icon4.svg'

const Manifesto = () => {

    const details = [
        {
            icon: icon1,
            title: "Technology",
            description: "We give people the opportunity to use technology to make finding a rental property as easy as checking email or clicking on a WhatsApp message."
        },
        {
            icon: icon2,
            title: "Time",
            description: "Time is money and we respect both. We offer fair, clear prices and a service that will save you a lot of time and provide many more opportunities to rent."
        },
        {
            icon: icon3,
            title: "Humanity over money",
            description: "We choose people over profit and humanity over money. People come first and we are therefore proud of our great five star customer service."
        },
        {
            icon: icon4,
            title: "Out of the box",
            description: "We think “out-of-the-box”. This gives us the insight to give our customers the knowledge and skills to reclaim their dignity when looking for a rental home."
        },
    ]

    return (
        <>
            <section className="mainfestosection">
                <div className="container">

                    <div className="manifestomain">

                        {/* TOP CONTENT */}

                        <div className="manifestotop">
                            <h1>
                                <span>Rentslam</span> manifesto
                            </h1>

                            <p>
                                This is not some piece of inspirational text to tell you what we believe in. You are here, so you are looking for a rental home. This undoubtedly means that you have already spent far too much time behind your screen looking for your next apartment. So we'll keep it short and sweet:
                            </p>
                        </div>

                        {/* MANIFESTO ITEMS */}

                        <div className="manifestodown">

                            {details.map((detail, index) => (
                                <div className="manifestostep" key={index}>

                                    <img alt="" src={detail.icon}  />

                                    <span>{detail.title}</span>

                                    <p>{detail.description}</p>

                                </div>
                            ))}

                        </div>

                    </div>

                </div>
            </section>
        </>
    )
}

export default Manifesto
