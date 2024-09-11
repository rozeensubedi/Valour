import styled from "styled-components"

const PricingTableStyling = styled.section`
  position: relative;
  z-index: 5;
  .pricing-content {
    padding: 7rem 5rem;
    border-radius: 2rem;
    text-align: center;
    height: 100%;
    min-height: 65rem;
    color: var(--site-alt-text-color);
  }
  .pricing-left-content {
    background: var(--site-secondary-bg-color);
    color: var(--site-text-color);
  }
  .pricing-center-content {
    background: var(--site-secondary-color);
  }
  .pricing-right-content {
    background: var(--site-primary-color);
  }
  .pricing-center-content .site-title,
  .pricing-right-content .site-title {
    color: var(--site-alt-text-color);
  }
  .pricing-area {
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }
  .pricing-features-list li {
    padding: 1rem 0rem;
  }
  .pricing-content .button {
    background: var(--site-tertiary-bg-color);
    color: var(--site-alt-text-color);
    border: none;
  }
  .site-pricing-section p {
    color: #6e6e6e;
    margin: 0;
    font-size: var(--site-font-size-small);
  }
  @media only screen and (max-width: 1200px) {
    .pricing-content {
      padding: 5rem 2rem;
    }
  }
`
export default PricingTableStyling
