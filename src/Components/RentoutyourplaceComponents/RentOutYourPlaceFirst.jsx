import "../../Styles/RentoutyourplaceComponents/RentOutYourPlaceFirst.css"

import bgimg from "../../images/AboutPage/aboutbg.webp"
import arrow from "../../svgs/Vector.svg"

import icon from "../../svgs/RentoutyourplacePage/FirstComponents/Content-2.svg"
import icon1 from "../../svgs/RentoutyourplacePage/FirstComponents/Content-1.svg"
import icon2 from "../../svgs/RentoutyourplacePage/FirstComponents/Content.svg"
import icon3 from "../../svgs/RentoutyourplacePage/FirstComponents/Content-3.svg"
const RentOutYourPlaceFirst=()=>{
    const details=[
        {
            icon:icon,
            title:"Advertise homes for free"
        },
        {
            icon:icon1,
            title:"Find tenants immediately"
        },
        {
            icon:icon2,
            title:"No middle men"
        },
        {
            icon:icon3,
            title:"Extra help with contracts"
        },
    ]
    return(
        <>
            <section className="RentOutYourPlaceFirst">
                <div className="container">
                    <div className="Rentoutyourplacemain">
                        <div className="Rentoutyourplaceleft">
                            <div className="Rentoutyourplacelefttop">
                                <h1>Rent out your place</h1>
                                <p>You can find the best tenants for your rental property at RentSlam. You can offer your property for free and receive immediate responses from rental home seekers.</p>
                            </div>
                            <div className="Rentoutyourplaceleftmiddle">

                            {
                                details.map((item,index)=>(
                                    <div className="Rentoutyourplaceleftmiddledata" key={index}>
                                        <img alt="" src={item.icon}  />
                                        <p>{item.title} </p>
                                    </div>
                                ))
                            }
                            </div>
                            <button className="common-btn purple-button" >
                                <span>
                                    Learn more
                                </span>
                                <img alt="" src={arrow}  className="commonbtn-img" />
                            </button>
                        </div>
                        <div className="Rentoutyourplaceright">
                            <img src={bgimg} alt="Renting out your property illustration" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default RentOutYourPlaceFirst