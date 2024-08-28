import styled from "styled-components"
import CostCalculatorBg from "../../../common/assets/images/charity/cost-calculator/cost-calculator.jpg"

const CostCalculatorStyle = styled.section`
  .site-section.site-cost-section {
    background-image: url(${CostCalculatorBg});
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-size: cover;
    color: var(--site-alt-text-color);
    padding: 10rem 0 !important;
    position: relative;
    z-index: 1;
  }
  .site-section.site-cost-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--site-secondary-bg-color);
    opacity: 0.55;
    z-index: -1;
  }
  .site-cost-section .section-header .site-title {
    color: var(--site-alt-text-color);
  }
  .cost-number-items,
  .cost-payment-option,
  .cost-bottom-detail {
    align-items: center;
    display: flex;
    gap: 3rem;
    justify-content: space-between;
  }
  .cost-payment-option .cost-payment-item {
    width: 50%;
  }
  .cost-payment-detail-item span {
    display: block;
    font-size: var(--site-font-size-big);
    color: var(--site-primary-color);
    font-weight: 800;
  }
  .cost-payment-detail-item p {
    margin: 0;
    color: #9c9393;
  }
  .cost-calculator-container {
    background-color: var(--site-bg-color);
    color: var(--site-text-color);
    padding: 3rem;
  }
  select,
  select * {
    padding: 1.3rem;
    height: 5rem;
    width: 100%;
    border-color: #e5e5e5;
    outline: none;
  }
  input[type="submit"] {
    color: var(--site-alt-text-color);
    display: block;
  }
  .select-people {
    background: transparent;
    color: var(--site-text-color);
  }
  .cost-calculator-container h3 {
    font-weight: 600;
    font-size: 2.4rem;
  }
  .selected-btn {
    background: var(--site-primary-color);
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 1200px) {
    .cost-number-items {
      display: block;
    }
    .cost-number-items button {
      display: block;
      width: 100%;
      margin: 1rem 0;
    }
  }
  @media only screen and (min-width: 992px) {
    .cost-calculator-container {
      padding: 3.5rem 5rem;
      margin: 0 8rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .cost-payment-option {
      flex-direction: column;
    }
    .cost-payment-option .cost-payment-item {
      width: 100%;
    }
  }
`

export default CostCalculatorStyle
