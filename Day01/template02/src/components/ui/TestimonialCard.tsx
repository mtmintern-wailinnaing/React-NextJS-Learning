import React from "react";

interface TestimonialCardProps {
    imgSrc: string;
    name: string;
    role: string;
    detail: string;
}
export const TestimonialCard: React.FC<TestimonialCardProps> = ({ imgSrc, name, role, detail }) => {
    return (
        <div className="fifth-link-item text-center">
            <div className="pf-img text-center">
                <img src={imgSrc} alt={name} />
            </div>
            <p className="pf-detail">{detail}</p>
            <div className="pf-name-ps">
                <h2 className="pf-name cmn-bd-20">{name}</h2>
                <p className="cmn-rg-16">{role}</p>
            </div>
        </div>
    )
}