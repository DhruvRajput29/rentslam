
import { useState } from "react";
import "../../Styles/TestimonialsComponents/TestimonialsSecond.css"
import Googlerating from "../../svgs/googlerating";
import google from "../../svgs/google.svg";

import person1 from "../../images/successslider/1.webp";
import person2 from "../../images/successslider/2.optimized.webp";
import person3 from "../../images/successslider/3.webp";
import person4 from "../../images/successslider/4.optimized.webp";
import person5 from "../../images/successslider/5.optimized.webp";

const TestimonialsSecond = () => {

    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = 50;

    const persons = [
        {
            personimg: person1,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person2,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person3,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person4,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person1,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person2,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person3,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        },
        {
            personimg: person5,
            ratings: <Googlerating rating={5.0} />,
            description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
            link: "",
            name: "Lotte",
            place: "Amsterdam"
        }
    ];

    return (
        <section className="Testimonalssecondsection">
            <div className="container">
                <div className="Testimonalssecondmain">

                    <div className="Testimonalssecondmaintop">

                        {persons.map((person, index) => (
                            <div
                                className="Testimonalssecondmaintopperson"
                                key={index}
                            >
                                <div className="personrleft">
                                    <img 
                                        src={person.personimg}
                                        alt={person.name}
                                    />
                                </div>

                                <div className="personright">

                                    <span>{person.ratings}</span>

                                    <p>{person.description}</p>

                                    <p>
                                        <img  src={google} alt="Google" />
                                        <a href={person.link}>
                                            View on Google
                                        </a>
                                    </p>

                                    <h2>{person.name}</h2>

                                    <span>{person.place}</span>

                                </div>
                            </div>
                        ))}

                    </div>

                    {/* PAGINATION */}
                    <div className="Testimonalssecondmainbottom">

                        <button
                            className="Paginationarrow"
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            ‹
                        </button>

                        <div className="Paginationnumbers">

                            {[1, 2, 3].map((page) => (
                                <button
                                    key={page}
                                    className={`Paginationnumber ${currentPage === page ? "active" : ""}`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            ))}

                            <span className="Paginationdots">...</span>

                            <button
                                className={`Paginationnumber ${currentPage === totalPages ? "active" : ""}`}
                                onClick={() => setCurrentPage(totalPages)}
                            >
                                {totalPages}
                            </button>

                        </div>

                        <button
                            className="Paginationarrow"
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            ›
                        </button>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default TestimonialsSecond;
