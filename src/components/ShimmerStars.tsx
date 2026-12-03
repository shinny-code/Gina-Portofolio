import React, { useMemo } from 'react';
import '../styling/ShimmerStars.css';

const ShimmerStars: React.FC = () => {
    const stars = useMemo(() => {
        return Array.from({ length: 50 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            bottom: `${Math.random() * 30}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 1}s`,
        }));
    }, []);

    return (
        <div className="shimmer-container">
        {stars.map((star) => (
            <div
            key={star.id}
            className="shimmer-star"
            style={{
                left: star.left,
                bottom: star.bottom,
                animationDelay: star.animationDelay,
                animationDuration: star.animationDuration,
            }}
        ></div>
        ))}
        </div>
    );
};

export default ShimmerStars;
