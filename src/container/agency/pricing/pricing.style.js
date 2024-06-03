import styled from "styled-components"

export const PricingStyleWrapper = styled.div`
  #pricing{
    background-color: #f1f1f1;
    padding-top: 120px;
    padding-bottom: 90px;
    display: block;
  }

  .block-title {
    text-align: center;
    margin-bottom: 60px;
    color: #012237;
    font-size: 60px;
    font-weight: 700;
    margin: -15px 0;
  }
  
  .pricing-card-with-border{
    border: 2px solid #2da397;
    margin: 20px;
    position: relative;
  }
  .pricing-card{
    background-color: white;
    position: absolute;
    top: 0;
    right: 0;
  }
  
  .pricing-card .pricing-card-price {
    color: #2da397;
    font-size: 60px;
    font-weight: 400;
    line-height: 1em;
    color: #2da397;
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
  .pricing-card .pricing-card-tag-line{
    font-size: 12px;
    text-transform: uppercase;
    color: #2da397;
    font-weight: 600;
    letter-spacing: .2em;
    line-height: 1em;
    margin: 0;
  }
`

