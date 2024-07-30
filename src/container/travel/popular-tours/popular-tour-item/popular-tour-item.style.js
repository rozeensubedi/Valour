import styled from "styled-components";

const PopularTourItemStyle = styled.div`
 .popular-tour-item {
    box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -moz-box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -webkit-box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    border-radius: 3px;
    -moz-border-radius: 3px;
    -webkit-border-radius: 3px;
    // padding: 0 !important;
  }
      .popular-tour-content {
    background: #fff;
    padding: 0.5rem;
    padding-top: 2rem;
    position: relative;
    color: #8c8c8c;
  }
  .popular-tour-content-title {
    font-weight: 400;
    letter-spacing: 0px;
    text-transform: none;
    padding-right: 0;
    color: #383838;
  }
  .popular-tour-content-title a {
    color: #333;
    margin: 0;
    display: flex !important;
    justify-content: space-between;
    gap: 8px;
  }
  .popular-tour-content-title span {
  }
   .tour-info {
    font-size: var(--site-font-size-normal);
    font-weight: 500;
    align-items: center;
    display: flex;
  }
  .tour-info > svg {
    margin-right: 12px;
  }
  .review-star {
    margin-right: 0.4rem;
  }
  .review-text {
    margin-left: 0.6rem;
    font-size: 1.1rem;
    font-weight: 400;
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
    color: #f97150;
    font-size: var(--site-font-size-medium);
    line-height: 1;
    margin-top: 6px;
    font-weight: 800;
  }
  .item-ribbon {
    color: #fff;
    background: #f97150;
    padding: 1rem 1.7rem;
    line-height: 1;
    z-index: 2;
    position: absolute;
    font-size: var(--site-font-size-small);
    font-weight: 600;
    border-right-color: rgba(249, 113, 80, 0.5);
    border-width: 0 1rem 1rem 1rem;
    border-left-color: transparent;
    border-top-color: transparent;
    border-bottom-color: transparent;
    top: -20px;
  }
    .review-section{
    text-align: left;
    }
`;
export default PopularTourItemStyle