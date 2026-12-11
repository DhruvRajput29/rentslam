import "../../Styles/ArticleComponents/OtherArticle.css"
import img1 from "../../images/knowledgebase components/Image (1).webp";
import arrow from "../../svgs/Vector.svg"
const OtherArticle=()=>{
    const products = [
    {
        img: img1,
        category: "Category",
        title: "Blog title heading will go here",
    },
    {
        img: img1,
        category: "Category",
        title: "Blog title heading will go here",
    },
    {
        img: img1,
        category: "Category",
        title: "Blog title heading will go here",
    }
]
    return(
        <>
            <section className="Otherarticlesection">
                <div className="container">
                    <div className="Otherarticlemain">
                        <h1>Other articles</h1>
                        <div className="articleproducts">
                            {
                                products.map((item,index)=>(

                                    <div className="articleproduct" key={index}>
                                        <img src={item.img} alt={item.title} />
                                        <span>{item.category} </span>
                                        <h2>{item.title}</h2>
                                    </div>
                                ))
                            }

                        </div>
                        <button className="common-btn" >
                            <span>View all</span>
                            <img alt="" src={arrow}  className="commonbtn-img" />
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}
export default OtherArticle