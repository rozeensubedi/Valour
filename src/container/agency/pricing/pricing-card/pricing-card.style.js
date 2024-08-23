import styled from "styled-components"
import bgImage from "../../../../common/assets/images/agency/pattern/bg-highlights.webp"

const PricingCardStyle = styled.div`
    .pricing-card-with-border {
        position: relative;
        padding: 8rem;
        z-index: 2;
    }

    .pricing-card-with-border:before {
        background: var(--site-bg-color) url(${bgImage}) no-repeat;
        content: "";
        position: absolute;
        width: 95%;
        height: 100%;
        top: 0;
        left: 2rem;
        transition: 0.4s all;
        z-index: 1;
    }

    .pricing-card {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        position: relative;
        z-index: 3;
    }

    .pricing-card-with-border:hover::before {
        left: 0;
    }

    .pricing-card-with-border::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 90%;
        height: 100%;
        max-width: 30%;
    }

    .pricing-card-with-border-basic::after {
        border: 0.2rem solid #2da397;
    }

    .pricing-card-with-border-medium::after {
        border: 0.2rem solid var(--site-primary-color);
    }

    .pricing-card-with-border-premium::after {
        border: 0.2rem solid #7c4bc0;
    }

    .pricing-card .pricing-card-price {
        color: #2da397;
        font-size: 7.2rem;
        line-height: 1em;
    }

    .pricing-card .pricing-card-name {
        font-size: var(--site-font-size-normal);
        text-transform: uppercase;
        letter-spacing: 0.2em;
        line-height: 1em;
    }

    .pricing-card .pricing-card-list {
        border-top: 1px solid rgba(var(--site-alt-rgb-color), 0.1);
        padding: 3rem 0;
    }

    .pricing-card li {
        color: #81868a;
        font-size: var(--site-font-size-normal);
        line-height: 3.4rem;
    }

    .pricing-card .pricing-card-tag-line {
        font-size: 1.2rem;
        text-transform: uppercase;
        color: #2da397;
        font-weight: 600;
        letter-spacing: 0.2em;
        line-height: 1em;
        margin: 0;
    }

    .pricing-card-tag-line-medium,
    .pricing-card-price-medium {
        color: #f16101 !important;
    }

    .pricing-card-tag-line-premium,
    .pricing-card-price-premium {
        color: #7c4bc0 !important;
    }

    @media (max-width: 992px) {
        .pricing-cards-wrapper {
            flex-wrap: wrap;
        }

        .pricing-card-with-border {
            min-width: 100%;
        }
    }
`
export default PricingCardStyle
