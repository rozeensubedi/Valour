import styled from "styled-components"

export const PricingStyleWrapper = styled.div`
  #pricing {
    background-color: #f1f1f1;
    padding-top: 120px;
    padding-bottom: 90px;
    display: block;
  }
  ul {
    list-style-type: none;
  }

  .block-title {
    text-align: center;
    margin-bottom: 60px;
    color: #012237;
    font-size: 60px;
    font-weight: 700;
    margin: -15px 0;
  }
  .pricing-card-with-border {
    max-width: 30%;
    width: 100%;
    position: relative;
    color: black;
    z-index: 11;
    padding: 60px 80px;
    margin-bottom: 30px;

  }
  .pricing-card-with-border::before {
    content: "";
    background-color: #fff;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 20px;
    transition: 0.4s all;

    z-index: 10;
  }
  .pricing-card {
    z-index: 12;
    position: relative;
  }
  .pricing-card-with-border:hover::before {
    left: 0px;
  }
  .pricing-card-with-border::after {
    content: "";
    max-width: 30%;
    width: 90%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
  }
  .pricing-card-with-border-basic::after{
    border: 2px solid #2da397;
  }
  .pricing-card-with-border-medium::after{
    border: 2px solid #f16101;
  }
  .pricing-card-with-border-premium::after{
    border: 2px solid #7c4bc0;
  }

  .pricing-cards-wrapper {
    justify-content: space-between;
    margin: auto;
    width: 90%;
  }
  .pricing-card .pricing-card-price{
    color: #2da397;
    font-size: 60px;
    font-weight: 400;
    line-height: 1em;
    margin: 0 0 -15px;
  }
  .pricing-card .pricing-card-name {
    font-size: 14px;
    font-weight: 600;
    color: #012237;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    line-height: 1em;
    margin: 30px 0 40px;
  }
  .pricing-card .pricing-card-list {
    border-top: 1px solid #f1f1f1;
    padding-top: 40px;
    margin: 0 0 35px;
  }
  .pricing-card li{
    color: #81868a;
    font-size: 16px;
    line-height: 34px;
}
  }
  .pricing-card .pricing-card-btn {
    background-color: #f1f1f1;
    color: #81868a;
    font-size: 16px;
    padding: 16.5px 48px;
    margin-bottom: 40px;
    display: inline-block;
    vertical-align: middle;
    border: none;
    outline: none;
    font-weight: 700;
    transition: all 0.4s ease;
  }

  .pricing-card .pricing-card-tag-line {
    font-size: 12px;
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
