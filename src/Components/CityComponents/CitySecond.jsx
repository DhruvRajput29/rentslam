
import "../../Styles/CityComponents/CitySecond.css";
import arrow from "../../svgs/Vector.svg"
import product1 from "../../images/CityComponents/secondcomponents/Image-1.webp";
import product2 from "../../images/CityComponents/secondcomponents/Image-2.webp";
import product3 from "../../images/CityComponents/secondcomponents/Image-3.webp";

const CitySecond = () => {

    const products = [
        {
            img: product1,
            pname: "Van Hallstraat",
            place: "Amsterdam",
            price: "€1400 p.m.",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            room: "2 R",
            area: "86 M²",
            furnished_or_not: "Furnished"
        },
        {
            img: product2,
            pname: "Van Hallstraat",
            place: "Amsterdam",
            price: "€1400 p.m.",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            room: "2 R",
            area: "86 M²",
            furnished_or_not: "Furnished"
        },
        {
            img: product3,
            pname: "Van Hallstraat",
            place: "Amsterdam",
            price: "€1400 p.m.",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            room: "2 R",
            area: "86 M²",
            furnished_or_not: "Furnished"
        }
    ];

    return (
        <section className="Citysecondsection">
            <div className="container">

                <div className="Citysecondmain">

                    {products.map((product, index) => (
                        <div className="Citysecondcard" key={index}>

                            {/* PROPERTY IMAGE */}
                            <div className="Citysecondcardimage">
                                <img  src={product.img} alt={product.pname} />
                            </div>

                            {/* PROPERTY DETAILS */}
                            <div className="Citysecondcardcontent">

                                <div className="Citysecondcardtop">
                                    <h2>{product.pname}</h2>
                                    <span>{product.place}</span>
                                </div>

                                <h3>{product.price}</h3>

                                <p className="Citysecondcarddescription">
                                    {product.description}
                                </p>

                                {/* PROPERTY FEATURES */}
                                <div className="Citysecondcardfeatures">

                                    <div className="Citysecondfeature">
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path d="M6 3H18V21H6V3Z" stroke="currentColor" strokeWidth="1.5" />
                                            <path d="M10 7H14" stroke="currentColor" strokeWidth="1.5" />
                                        </svg>
                                        <span>{product.room}</span>
                                    </div>

                                    <div className="Citysecondfeature">
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <rect x="3" y="5" width="18" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
                                            <path d="M8 5V19M16 5V19" stroke="currentColor" strokeWidth="1.5" />
                                        </svg>
                                        <span>{product.area}</span>
                                    </div>

                                    <div className="Citysecondfeature">
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path d="M4 11L12 5L20 11V19H4V11Z" stroke="currentColor" strokeWidth="1.5" />
                                            <path d="M9 19V13H15V19" stroke="currentColor" strokeWidth="1.5" />
                                        </svg>
                                        <span>{product.furnished_or_not}</span>
                                    </div>

                                </div>

                                {/* PROPERTY BUTTON */}
                                <a href="##" className="common-btn Citysecondcardbutton">
                                   <span> View on RentSlam</span>  <img alt="" src={arrow}  className="commonbtn-img" />
                                </a>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default CitySecond;
