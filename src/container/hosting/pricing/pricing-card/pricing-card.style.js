import styled from "styled-components"

const PricingCardStyle = styled.div`
    .pricing-package-wrapper {
        border-radius: 2rem;
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        position: relative;
        width: 100%;
        -ms-flex-wrap: wrap;
        flex-wrap: wrap;
        align-content: flex-start;
        align-items: flex-start;
        flex-direction: column;
        padding: 4.5rem;
    }

    .pricing-package-wrapper-deluxe {
        background-image: linear-gradient(180deg, #73A8F1 0%, #684AC3 100%);
        color: #fff;
    }

    .pricing-package-wrapper-deluxe .pricing-badge {
        background: #000;
        color: #fff;
        display: inline-block;
        padding: 0.5rem 1rem;
        position: absolute;
        top: -1.5rem;
        left: 0;
        right: 0;
        width: 14rem;
        margin: 0 auto;
        border-radius: 0.5rem;
        text-transform: uppercase;
        text-align: center;
    }

    .pricing-package-wrapper .plan-pricing-description {
        background-color: transparent;
        margin: 0 0 3rem;
        padding: 1rem 1.5rem;
        border-radius: 1rem 1rem 1rem 1rem;
    }

    .pricing-package-wrapper-basic .plan-pricing-description {
        background-image: linear-gradient(180deg, #EF7675 0%, #FBA37F 100%);
        color: #fff;
    }

    .pricing-package-wrapper-deluxe .plan-pricing-description {
        background-color: #FFF;
        color: var(--site-text-color);
    }

    .pricing-package-wrapper-enterprise .plan-pricing-description {
        background-image: linear-gradient(180deg, #62DE84 0%, #2DBA87 100%);
        color: #fff;
    }

    .plan-pricing-header {
        margin: 2rem 0;
    }

    .plan-pricing-header .site-title {
        margin-bottom: 1rem;
        text-transform: capitalize;
    }

    .plan-pricing-header .pricing-package-price {
        font-size: 1.8rem;
        font-weight: 700;
    }

    .pricing-package-features .plan-pricing-list {
        display: flex;
        flex-direction: column;
        font-size: 1.4rem;
        gap: 1rem;
        transform: translateX(-1.5rem);
        margin-bottom: 3rem;
        padding-bottom: 3rem;
    }

    .pricing-package-features .plan-pricing-list li {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .pricing-package-wrapper .pricing-package-button {
        display: block;
        font-size: 1.4rem;
        font-weight: 700;
        text-transform: uppercase;
        box-shadow: 0 0.5rem 1rem 0 rgba(246, 143, 122, 0.2);
        transition: background-position .5s ease !important;
        background-image: linear-gradient(285deg, #ff7f42, #ffc160, #ff7f42);
        background-size: 200% auto;
        text-align: center;
        border-radius: 0.8rem;
        color: #fff;
        padding: 1rem 2rem;
        width: 100%;
    }

    .pricing-package-wrapper .pricing-package-button:hover,
    .pricing-package-wrapper .pricing-package-button:focus {
        background-image: linear-gradient(285deg, #ff7f42, #ffc160, #ff7f42);
        background-position: -100% center
    }

`
export default PricingCardStyle
