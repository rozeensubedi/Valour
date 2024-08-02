import styled from "styled-components"

const PopularTourItemStyle = styled.div`
  .popular-tour-item {
    box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -moz-box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -webkit-box-shadow: 0 0 23px rgba(10, 10, 10, 0.08);
    -moz-border-radius: 2rem;
    -webkit-border-radius: 2rem;
    border-radius: 2rem;
    overflow: hidden;
    position: relative;
  }
  .item-tags {
    background: var(--site-primary-color);
    color: var(--site-alt-text-color);
    font-size: 1.2rem;
    font-weight: 400;
    padding: 0.4rem 1rem;
    position: absolute;
    top: 3rem;
    right: 3rem;
    z-index: 2;
    border-radius: 0.5rem;
  }
  .popular-tour-image a {
    position: relative;
    height: 100%;
    widht: 100%;
    display: block;
  }
  .popular-tour-image img {
    width: 100%;
    height: 32rem;
    object-fit: cover;
    transition: 0.3s all ease-in-out;
  }
  .popular-tour-item:hover .popular-tour-image img {
    transform: scale(1.1);
  }
  .popular-tour-content {
    background: var(--site-bg-color);
    padding: 2rem 3rem;
    position: relative;
    color: #8c8c8c;
  }
  .popular-tour-content .site-title-medium a,
  .popular-tour-info {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .popular-tour-content .site-title-medium svg {
    width: 7rem;
    height: 7rem;
    color: var(--site-primary-color);
  }
  .popular-price-rate .column-8 {
    align-self: center;
  }
  .review-section {
    display: flex;
    gap: 0.7rem;
  }
  .popular-price-rate .column-4 {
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
  .review-text{
    font-size: 1.4rem;
  }
`
export default PopularTourItemStyle
