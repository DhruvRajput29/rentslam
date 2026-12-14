import bgimg from "../../images/CityComponents/firstcomponents/Image (3).optimized.webp"
import icon1 from "../../svgs/CityComponents/cityfirstcomponents/Content.svg"
import icon2 from "../../svgs/CityComponents/cityfirstcomponents/Content-1.svg"
import icon3 from "../../svgs/CityComponents/cityfirstcomponents/Content-2.svg"
import icon4 from "../../svgs/CityComponents/cityfirstcomponents/Content-3.svg"

import "../../Styles/CityComponents/CityFirst.css"
const CityFirst=()=>{
    const details =[
        {
            icon:icon1,
            title:"Neighborhoods"
        },
        {
            icon:icon2,
            title:"Types of property"
        },
        {
            icon:icon3,
            title:"Average price"
        },
        {
            icon:icon4,
            title:"Tips and Tricks"
        }
    ]
    return(
        <>
            <section className="Cityfirstsection">
                <div className="container">
                    <div className="Cityfirstmain">
                        <div className="Cityfirstmainleft">
                            <div className="Cityfirstmainlefttop">
                                <h1>Rentals in <span>Amsterdam</span> </h1>
                            <p>
                                Rental properties in Amsterdam are in high demand because of its vibrant atmosphere, diverse cultural scenes and lively city life. If you are looking for a rental property in Amsterdam, RentSlam is the right place for you. We understand that finding a suitable property in this popular city can be challenging. Therefore, we can provide you with a specific offer of rental properties in Amsterdam if you specify the right requirements. Below are some examples of how you can receive the properties by email or WhatsApp.
                            </p>
                            </div>
                            <div className="Cityfirstmainleftbottom">
                                {
                                    details.map((item,index)=>(
                                        <div key={index}>
                                            <img alt="" src={item.icon}  />
                                            <p>{item.title} </p>
                                        </div>
                                    ))
                                }
                            </div>

                        </div>
                        <div className="Cityfirstmainright">
                            <img src={bgimg} alt="City rental guide featured" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default CityFirst