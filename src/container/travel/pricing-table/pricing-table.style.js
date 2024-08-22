import styled from "styled-components"

const PricingTableStyling = styled.section`
  .pricing-content {
    padding: 7rem 5rem;
    border-radius: 2rem;
    text-align: center;
    color: var(--site-alt-text-color);
  }
  .pricing-left-content {
    background: var(--site-secondary-bg-color);
    color: var(--site-text-color);
    transform: scale(0.97);
  }
  .pricing-center-content {
    background: var(--site-secondary-color);
  }
  .pricing-right-content {
    background: var(--site-primary-color);
    transform: scale(0.97);
  }
  .pricing-area {
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }
  .pricing-features {
    margin: 0;
    padding: 0;
    margin-bottom: 2rem;
  }
  .pricing-features li {
    padding: 1rem 0rem;
  }
  .button {
    background: #000;
    color: #fff;
    font-weight: 500;
    padding: 2rem 4rem;
    border-radius: 0.4rem;
    border: none;
  }
  .button:hover {
    background: #000;
    transform: scale(1.1);
  }
  .site-pricing-section p {
    color: #6e6e6e;
  }
  @media only screen and (min-width: 768px) {
    .site-pricing-section .site-header {
      width: 70rem;
      margin: 0 auto 5rem;
    }
  }
  @media only screen and (max-width: 1200px) {
    .pricing-content {
      padding: 5rem 2rem;
    }
    .pricing-left-content,
    .pricing-left-content {
      transform: none;
    }
  }
`
export default PricingTableStyling
