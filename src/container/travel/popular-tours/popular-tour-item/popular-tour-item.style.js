import styled from "styled-components"

const PopularTourItemStyle = styled.div`
  text-align: left;
  .popular-tour-item {
    box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -moz-box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -webkit-box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    border-radius: 3px;
    -moz-border-radius: 3px;
    -webkit-border-radius: 3px;
  }
  .popular-tour-content {
    background: #fff;
    padding: 2rem;
    padding-top: 3rem;
    position: relative;
    color: #8c8c8c;
  }
  .popular-tour-content-title {
    font-weight: 400;
    letter-spacing: 0px;
    text-transform: none;
    padding-right: 0;
    color: #383838;
    font-size: var(--site-font-size-small);
  }
  .popular-tour-content-title a {
    color: #333;
    margin: 0;
  }
  .popular-tour-content-title svg {
    margin-right: 0.8rem;
    display: block;
  }
  .popular-tour-content-title span {
  }
  .tour-info {
    font-size: var(--site-font-size-normal);
    font-weight: 300;
    align-items: center;
    display: flex;
    text-align: left;
  }
  .tour-info > svg {
    margin-right: 12px;
  }
  .review-star {
    margin-right: 0.4rem;
  }

  .price-list {
    text-align: right;
  }
  .prev-price {
    color: #a7a7a7;
    font-size: var(--site-font-size-small);
    font-weight: 400;
    line-height: 1;
    text-decoration: line-through;
  }
  .new-price {
    color: var(--site-secondary-color);
    font-size: var(--site-font-size-medium);
    line-height: 1;
    margin-top: 6px;
    font-weight: 600;
  }
  .item-ribbon {
    color: #fff;
    background: var(--site-primary-color);
    padding: 1rem;
    line-height: 1;
    z-index: 2;
    position: absolute;
    font-size: var(--site-font-size-normal);
    font-weight: 600;
    border-right-color: rgba(249, 113, 80, 0.5);
    border-width: 0 1rem 1rem 1rem;
    border-left-color: transparent;
    border-top-color: transparent;
    border-bottom-color: transparent;
    top: -20px;
    font-weight: 400;
  }
  .review-section {
    display: flex;
    align-items: center;
    font-size: 1.5rem;
  }
`
export default PopularTourItemStyle
