import styled from "styled-components"

const PricingStyleWrapper = styled.section`
    .pricing-payment-type {
        text-align: center;
        margin-bottom: 5rem;
    }

    .plan-pricing-row {
        width: 100%;
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        padding-left: 5%;
        padding-right: 5%;
    }

    .plan-pricing-row .plan-pricing-panel {
        position: relative;
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        width: 33.33%;
    }

    @media (max-width: 991px) {
        .plan-pricing-row {
            flex-direction: column;
            padding-left: 0;
            padding-right: 0;
        }

        .plan-pricing-row .plan-pricing-panel {
            width: 100%;
        }
    }

    .pricing-payment-type button {
        background-color: var(--site-bg-color);
        color: #333;
        border-radius: 3rem;
        padding: 1.5rem 3rem;
        margin: 0 1rem;
        border-color: #eceef0;
        font-weight: 400;
        font-size: var(--site-font-size-normal);
    }

    .pricing-payment-type button:hover {
        color: var(--site-secondary-color);
    }


    .pricing-type-active {
        background-color: var(--site-secondary-color) !important;
        color: #fff !important;
    }

    .pricing-heading-title {
        color: #333;
        font-size: 32px;
        font-weight: 700;
        line-height: 38.4px;
        margin: 0;
        text-align: center;
    }

    .pricing-heading-content {
        color: #66686a;
        font-size: var(--site-font-size-small);
        font-weight: 400;
        text-transform: capitalize;
        line-height: 3rem;
        margin: 1.5rem 0 0 0;
        padding: 2rem;
    }

    .pricing-package-wrapper-premium .pricing-package-button {
        background-color: var(--site-bg-color);
    }

    .pricing-package-wrapper-premium .pricing-package-button:hover,
    .pricing-package-wrapper-enterprise .pricing-package-button {
        background-color: #333;
        color: var(--site-alt-text-color);
    }

    .pricing-package-wrapper-enterprise .pricing-package-button:hover {
        background: var(--site-secondary-color);
    }
`

export default PricingStyleWrapper
