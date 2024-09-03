import styled from "styled-components"

const PricingStyle = styled.section`
  .pricing-section-content {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    padding: 3rem 4rem;
    background: linear-gradient(145deg, #dfdfdf, #fafafa);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border-radius: 2rem;
    transition: all 0.3s;
    min-height: 25rem;
    color: rgba(8, 8, 8, 0.6);
  }
  .site-pricing-section .button {
    display: inline-flex;
    gap: 1.5rem;
    padding-left: 1.5rem
    padding-right: 1.5rem
    align-items: center;
    margin-bottom: 5rem;
  }
  .site-pricing-section .button:hover {
    background-color: transparent;
    color: var(--site-text-color);
  }
  .pricing-top-content .pricing-number {
    font-size: 3rem;
    font-weight: 800;
    color: var(--site-primary-color);
  }
  .pricing-section-content .pricing-subtitle {
    font-size: 1.8rem;
    font-weight: 400;
  }
  .pricing-section-content .pricing-top-content,
  .pricing-section-content .pricing-bottom-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .pricing-bottom-content h3 {
    margin: 0;
    font-weight: 700;
  }
  .pricing-section-content:hover {
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
    color: var(--site-alt-text-color);
  }
  .pricing-section-content:hover .pricing-number,
  .pricing-section-content:hover .site-title {
    color: var(--site-alt-text-color);
  }
  @media only screen and (min-width: 992px) {
    .site-pricing-section .section-header {
      padding-right: 15rem;
    }
    .site-pricing-section > .wrapper > .column-row > .column-4.column-sm-12 {
      align-self: end;
      text-align: end;
    }
  }
`

export default PricingStyle
