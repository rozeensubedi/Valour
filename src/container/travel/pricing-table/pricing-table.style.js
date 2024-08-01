import styled from "styled-components"

const PricingTableStyling = styled.section`
  background-color: #fff;
  padding: 6rem 0 3rem 0;
  text-align: center;
  .pricing-table-item {
    padding: 7rem 5rem;
    border-radius: 2rem;
  }
  .pricing-table-item-half-board {
    background: #f9f4f0;
    transform: scale(0.97);
  }
 
  .pricing-table-item-all-inclusive {
    background: var(--site-primary-color);
    color: #fff;
  }
  .pricing-table-item-excursions-included {
    background: #cc976c;
    color: #fff;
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
    padding: 1.5rem 3rem;
    border-radius: 1.2rem;
    border: none;
  }
  .button:hover {
    background: #000;
    transform: scale(1.1);
  }
  p {
    color: #6e6e6e;
    line-height: 1.5;
    font-size: var(--site-font-size-small);
  }
`
export default PricingTableStyling
