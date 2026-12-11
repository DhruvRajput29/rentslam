
const Googlerating = ({ rating = 5 }) => {

    const validRating = Number.isFinite(Number(rating))
        ? Math.max(0, Math.min(5, Number(rating)))
        : 0;

    return (
        <div className="google-star-rating">
            {[1, 2, 3, 4, 5].map((star) => {

                const fill = Math.max(
                    0,
                    Math.min(1, validRating - star + 1)
                );

                const gradientId = `google-star-gradient-${star}`;

                return (
                    <svg
                        key={star}
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                    >
                        <defs>
                            <linearGradient id={gradientId}>
                                <stop
                                    offset={`${fill * 100}%`}
                                    stopColor="#FFA500"
                                />
                                <stop
                                    offset={`${fill * 100}%`}
                                    stopColor="#dcdcdc"
                                />
                            </linearGradient>
                        </defs>

                        <path
                            d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26Z"
                            fill={`url(#${gradientId})`}
                        />
                    </svg>
                );
            })}
        </div>
    );
};

export default Googlerating;
