import "../../Styles/RentoutyourplaceComponents/TipsAndTricks.css"
import arrow from "../../svgs/Vector.svg"
import icon1 from "../../svgs/RentoutyourplacePage/second components/Content.svg"
import icon2 from "../../svgs/RentoutyourplacePage/second components/Content-1.svg"
import icon3 from "../../svgs/RentoutyourplacePage/second components/Content-2.svg"
import icon4 from "../../svgs/RentoutyourplacePage/second components/Content-3.svg"

const TipsAndTricks=()=>{
    const details=[
        {
            icon:icon1,
            title:"Good pictures",
            desciption:"The difference between sharp photos with lots of light and dark blurred photos is so great that it changes the perceived  value of your property."
        },
        {
            icon:icon2,
            title:"Clear discription",
            desciption:"It is important that the description coverd all the important things and is well written (without language errors), otherwise it will quickly look like a scam."
        },
        {
            icon:icon3,
            title:"Correct price",
            desciption:"Make sure the rent is realistic and fits the property and the location. If you over price it, no one will want to rent it. If under price it, no one will trust it."
        },
        {
            icon:icon4,
            title:"Quick response",
            desciption:"When you receive messages from tenants, respond quickly. If you are too slow, they have often already rented another property."
        }
    ]
    return(
        <>
            <section className="TipsAndTricks">
                <div className="container">
                    <div className="Tipsandtricksmain">
                        <div className="Tipsandtricksmaintop">
                            <h1>Tips and tricks</h1>
                            <p>Finding a good tenant is very easy with RentSlam. But to make sure you go about it the right way, here are some tips.t</p>
                        </div>
                        <div className="Tipsandtricksmainbottam">
                            {
                                details.map((item,index)=>(
                                    <div className="Tipsandtricksmainbottamdata" key={index}>
                                        <div className="images">
                                            <img alt="" src={item.icon}  />

                                        </div>
                                        <div className="data">

                                        <span>{item.title}  </span>
                                        <p>{item.desciption} </p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                        <button className="common-btn purple-button">
                            <span>Rent out your place</span>
                            <img alt="" src={arrow}  className="commonbtn-img" />
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}
export default TipsAndTricks