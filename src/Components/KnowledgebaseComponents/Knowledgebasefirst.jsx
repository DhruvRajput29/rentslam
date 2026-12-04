
import { useMemo, useState } from "react";
import "../../Styles/KnowledgebaseComponents/knowledgebasefirst.css";

import img1 from "../../images/knowledgebase components/Image (1).png";
import search from "../../svgs/KnowledgebaseComponents/search_icon.svg";

const Knowledgebasefirst = () => {
    const [activeCategory, setActiveCategory] = useState("View all");
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const products = [
        {
            img: img1,
            category: "Category",
            title: "Blog title heading will go here",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
        },
        {
            img: img1,
            category: "Category",
            title: "Blog title heading will go here",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
        },
        {
            img: img1,
            category: "Category",
            title: "Blog title heading will go here",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
        },
        {
            img: img1,
            category: "Category",
            title: "Blog title heading will go here",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
        },
        {
            img: img1,
            category: "Category",
            title: "Blog title heading will go here",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
        },
        {
            img: img1,
            category: "Category",
            title: "Blog title heading will go here",
            description:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
        }
    ];

    const categories = ["View all", "Rent fraud", "Category"];

    const filteredProducts = useMemo(() => {
        return products.filter((item) => {
            const matchesCategory =
                activeCategory === "View all" ||
                item.category.toLowerCase() === activeCategory.toLowerCase();

            const matchesSearch =
                item.title.toLowerCase().includes(searchText.toLowerCase()) ||
                item.category.toLowerCase().includes(searchText.toLowerCase()) ||
                item.description.toLowerCase().includes(searchText.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchText]);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setCurrentPage(1);
    };

    return (
        <section className="knowledgebasesection">
            <div className="container">
                <div className="knowledgebasemain">

                    {/* Heading */}
                    <div className="knowledgebasemaintop">
                        <h1>
                            <span>Knowledge</span> base
                        </h1>

                        <p>
                            Questions about renting a property, or just curious
                            about the latest housing market news? Choose your
                            category below or use the search box to find the
                            information you are looking for.
                        </p>
                    </div>

                    {/* Filters and Search */}
                    <div className="knowledgebasemainbottam">

                        <div className="knowledgebasemainbottamoptions">
                            <div className="options">
                                {categories.map((category) => (
                                    <button
                                        type="button"
                                        key={category}
                                        className={
                                            activeCategory === category
                                                ? "active"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleCategoryChange(category)
                                        }
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>

                            <div className="searchbar">
                                <input
                                    type="text"
                                    placeholder="Search articles..."
                                    value={searchText}
                                    onChange={(e) => {
                                        setSearchText(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                />

                                <img src={search} alt="Search" />
                            </div>
                        </div>

                        {/* Product Cards */}
                        <div className="knowledgebasemainbottamproducts">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((item, index) => (
                                    <article className="products" key={index}>
                                        <img
                                            className="productimage"
                                            src={item.img}
                                            alt={item.title}
                                        />

                                        <div className="productdetails">
                                            <span className="productcategory">
                                                {item.category}
                                            </span>

                                            <h2>{item.title}</h2>

                                            <p>{item.description}</p>
                                        </div>
                                    </article>
                                ))
                            ) : (
                                <div className="no-products">
                                    No articles found.
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {filteredProducts.length > 0 && (
                            <div className="knowledgebasemainbottampagination">
                                <button
                                    type="button"
                                    className="pagination-arrow"
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((page) =>
                                            Math.max(1, page - 1)
                                        )
                                    }
                                    aria-label="Previous page"
                                >
                                    ‹
                                </button>

                                {[1, 2, 3].map((page) => (
                                    <button
                                        type="button"
                                        key={page}
                                        className={
                                            currentPage === page
                                                ? "current"
                                                : ""
                                        }
                                        onClick={() => setCurrentPage(page)}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <span>...</span>

                                <button
                                    type="button"
                                    onClick={() => setCurrentPage(50)}
                                    className={
                                        currentPage === 50 ? "current" : ""
                                    }
                                >
                                    50
                                </button>

                                <button
                                    type="button"
                                    className="pagination-arrow"
                                    onClick={() =>
                                        setCurrentPage((page) =>
                                            Math.min(50, page + 1)
                                        )
                                    }
                                    disabled={currentPage === 50}
                                    aria-label="Next page"
                                >
                                    ›
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Knowledgebasefirst;
