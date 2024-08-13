import styled from "styled-components"
import CostCalculatorBg from "../../../common/assets/images/charity/cost-calculator/cost-calculator.jpg"

const CostCalculatorStyle = styled.section`
  background-image: url(${CostCalculatorBg});
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-size: cover;
  color: #fff;
  h3 {
    text-align: center;
  }
  .selected-btn {
    background: var(--site-primary-color) !important;
    color: #fff;
  }
  .cost-calculator-container {
    background: #fff;
    color: #000;
    width: 75%;
    margin: 0 auto;
    padding: 8rem;
  }
  .cost-calculator-container p {
    color: #686868;
    font-size: var(--site-font-size-small);
    font-weight: 400;
    letter-spacing: 0.2rem;
    margin: 1rem 0 !important;
  }
  .no-of-people-items {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  button.item {
    border: 1px solid #000;
    padding: 1rem;
    cursor: pointer;
    background: transparent !important;
    color: #000 !important;
    font-weight: 500;
  }
  select,
  select * {
    padding: 1.3rem !important;
    height: 5rem !important;
    width: 100% !important;
    border-color: #e5e5e5 !important;
    outline: none !important;
  }

  .bottom-area .column {
    align-self: center;
  }
  .bottom-area .column-4 {
    text-align: right;
  }
  .final-price {
    display: block;
    font-size: var(--site-font-size-big);
    color: var(--site-primary-color);
  }
  input[type="submit"] {
    color: #fff;
    display: block;
  }
  .select-people {
    background: transparent;
    color: #000;
  }

  @media only screen and (max-width: 1200px) {
    .cost-calculator-container {
      width: 100% !important;
    }
    .no-of-people-items {
      display: block;
    }
    .no-of-people-items > button {
      display: block;
      width: 100%;
      margin: 1rem 0;
    }
  }
`

export default CostCalculatorStyle
