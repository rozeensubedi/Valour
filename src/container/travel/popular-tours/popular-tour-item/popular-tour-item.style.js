import styled from "styled-components"

const PopularTourItemStyle = styled.div`
  .popular-tour-item {
    -moz-box-shadow: 0 0 6px rgba(10, 10, 10, 0.08);
    -webkit-box-shadow: 0 0 6px rgba(10, 10, 10, 0.08);
    -moz-border-radius: 2rem;
    -webkit-border-radius: 2rem;
    border-radius: 2rem;
    box-shadow: 0 0 6px rgba(10, 10, 10, 0.08);
    overflow: hidden;
    position: relative;

  }
  .popular-tour-image {
    overflow: hidden;
    position: relative;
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
  .popular-tour-categories {
    background: var(--site-primary-color);
    border-radius: 0.5rem;
    color: var(--site-alt-text-color);
    font-size: 1.2rem;
    font-weight: 500;
    padding: 0.4rem 1rem;
    position: absolute;
    right: 3rem;
    top: 3rem;
    z-index: 2;
  }
  .popular-tour-content {
    background: var(--site-secondary-bg-color);
    padding: 3rem;
    position: relative;
    color: #8c8c8c;
    overflow: hidden;

  }
  .popular-tour-content .site-title-medium a,
  .popular-tour-info {
    display: flex;
    gap: 1rem;
    align-items: center;
    height: 100px;
    max-height: 100%;
  }
  .popular-tour-content .site-title-medium svg {
    width: 6rem;
    height: 6rem;
    color: var(--site-secondary-color);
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
    margin-top: 0.6rem;
    font-weight: 600;
  }
  .review-text {
    font-size: 1.4rem;
  }
    @media (max-width: 1200px) {

    .site-title{
    width: 100%;
    // height: 100px;
    }
    }
    
`
export default PopularTourItemStyle
