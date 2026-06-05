import React from "react";

interface FeatureCardProps {
    imgSrc: string;
    altText: string;
    title: string;
    description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ imgSrc, altText, title, description }) => {
    return (
        <div className="ft-card">
            <img src={imgSrc} alt={altText} className="ft-card-img" />
            <h3 className="ft-card-ttl">{title}</h3>
            <p className="ft-card-des">{description}</p>
        </div>
    );
}