import styled from "styled-components"

const PricingCardStyle = styled.div`
  .pricing-package-wrapper {
    position: relative;
    border: 0.1rem solid #b0b0b0;
    border-radius: 2rem;
    color: var(--site-alt-text-color);
    padding: 4.5rem;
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
  .pricing-package-price {
    padding-bottom: 2rem;
    margin: 2rem 0;
    min-height: 19rem;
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

export default PricingCardStyle
