import styled from "styled-components"

export const PricingStyleWrapper = styled.div`
  .site-pricing-section {
    padding-top: 10rem;
    padding-bottom: 10rem;
    background-color: #f1f1f1;
  }
  ul {
    list-style-type: none;
  }
  .pricing-card-with-border {
    position: relative;
    padding: 8rem;
    margin-bottom: 3rem;
    z-index: 11;
  }
  .pricing-card-with-border:before {
    content: "";
    position: absolute;
    width: 95%;
    height: 100%;
    top: 0;
    left: 2rem;
    background-color: var(--site-bg-color);
    transition: 0.4s all;
    z-index: 10;
  }
  .pricing-card {
    position: relative;
    z-index: 12;
  }
  .pricing-card-with-border:hover::before {
    left: 0;
  }
  .pricing-card-with-border::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 90%;
    height: 100%;
    max-width: 30%;
  }
  .pricing-card-with-border-basic::after{
    border: 0.2rem solid #2da397;
  }
  .pricing-card-with-border-medium::after{
    border: 0.2rem solid #f16101;
  }
  .pricing-card-with-border-premium::after{
    border: 0.2rem solid #7c4bc0;
  }
  .pricing-cards-wrapper {
    justify-content: space-between;
    margin: auto;
    width: 90%;
  }
  .pricing-card .pricing-card-price{
    color: #2da397;
    font-size: 6rem;
    font-weight: 400;
    line-height: 1em;
    margin: 0 0 -1.5rem;
  }
  .pricing-card .pricing-card-name {
    font-size: var( --site-font-size-normal);
    font-weight: 600;
    color: #012237;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    line-height: 1em;
    margin: 30px 0 4rem;
  }
  .pricing-card .pricing-card-list {
    border-top: 0.1rem solid #f1f1f1;
    padding-top: 4rem;
    margin: 0 0 3.5rem;
  }
  .pricing-card li{
    color: #81868a;
    font-size: var( --site-font-size-normal);
    line-height: 3.4rem;
}
  }
  .pricing-card .pricing-card-btn {
    background-color: #f1f1f1;
    color: #81868a;
    font-size: var( --site-font-size-normal);
    padding: 1.65rem 4.8rem;
    margin-bottom: 4rem;
    display: inline-block;
    vertical-align: middle;
    border: none;
    outline: none;
    font-weight: 700;
    transition: all 0.4s ease;
  }

  .pricing-card .pricing-card-tag-line {
    font-size: 1.2rem;
    text-transform: uppercase;
    color: #2da397;
    font-weight: 600;
    letter-spacing: 0.2em;
    line-height: 1em;
    margin: 0;
  }
  .pricing-card-tag-line-medium, .pricing-card-price-medium{
    color: #f16101 !important;
  }
  .pricing-card-tag-line-premium, .pricing-card-price-premium{
    color: #7c4bc0 !important;
  }
  @media (max-width: 992px) {
      .pricing-cards-wrapper{
        flex-wrap: wrap;
      }
      .pricing-card-with-border{
        min-width:100%;
      }
}
`
