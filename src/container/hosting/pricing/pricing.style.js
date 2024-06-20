import styled from "styled-components"

const PricingStyleWrapper = styled.section`
  text-align: center;
  padding-top: 5rem;
  padding-bottom: 5rem;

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
  .pricing-package-wrapper {
    position: relative;
    border: 0.1rem solid #b0b0b0;
    border-radius: 2rem;
    color: var(--site-alt-text-color);
    padding: 4.5rem;
  }
  .pricing-package-wrapper-lite {
    background-color: #fff;
    color: #66686a;
  }
  .pricing-package-wrapper-premium {
    background-color: var(--site-secondary-color);
  }
  .pricing-package-wrapper-enterprise {
    background-color: #333;
  }
  .pricing-package-wrapper .site-title-medium {
    text-transform: uppercase;
    letter-spacing: 0.3rem;
  }
  .pricing-package-feature {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 18px;
    font-weight: 400;
    margin: 8px 0px;
    color: inherit;
  }
  .pricing-type-active {
    background-color: var(--site-secondary-color) !important;
    color: #fff !important;
  }
  .pricing-package-price {
    padding-bottom: 2rem;
    margin: 1rem 0;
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
  .price-prefix,
  .price-amount {
    font-size: 6rem;
    font-weight: 600;
  }
  .price-prefix {
    line-height: 7.2rem;
  }
  .price-suffix {
    font-size: 2.4rem;
    font-weight: 500;
  }
  .price-description {
    font-size: 1.9rem;
    font-weight: 400;
    line-height: 3rem;
    color: inherit;
    margin: 1rem 0;
  }
  .pricing-package-feature-inner span {
    padding-left: 1.6rem;
    color: inherit;
  }
  .pricing-package-feature-inner span:hover {
    color: #74e18c;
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
  .pricing-package-button {
    padding: 1.4rem;
    margin: 6rem 0 0 0;
    border-style: solid;
    border-width: 0.1rem;
    border-radius: 1rem;
    text-align: center;
    display: block;
    width: 100%;
    font-size: 1.8rem;
    font-weight: 400;
    text-decoration: none;
    border-color: #e7e7e7;
    transition: all 0.3s;
  }
  .pricing-package-button:hover {
    background-color: #333;
    color: var(--site-alt-text-color);
    cursor: pointer;
  }
  .pricing-feature {
    position: absolute;
    top: 2rem;
    right: 2rem;
    text-align: center;
    font-size: var(--site-font-size-normal);
    font-weight: 400;
    text-transform: capitalize;
    border: 1px dashed #3e8fee;
    border-radius: 3rem;
    padding: 0.5rem 1.2rem 0.3rem 1.2rem;
    color: var(--site-alt-text-color);
    background-color: #333;
  }
`

export default PricingStyleWrapper
