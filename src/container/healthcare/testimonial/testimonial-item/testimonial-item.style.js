import styled from "styled-components";

const TestimonialItemStyle = styled.div`
  .testimonial-content-detail {
    position: relative;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    text-align: left;
    height: 100%;
    background-color: #f5f7fa;
    -webkit-box-shadow: 0px 3px 15px rgba(0, 0, 0, 0.04);
    box-shadow: 0px 3px 15px rgba(0, 0, 0, 0.04);
    border-radius: 2rem;
    padding: 4rem 5rem;
    min-height: 47rem;
  }
  .review-stars > svg {
    margin-right: 0.5rem;
  }
  .review-text {
    margin: 0;
    margin-bottom: 1rem;
    color: #788094;
    font-size: var(--site-font-size-small);
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .testimonial-info-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .client-info-content p {
    display: block;
    margin-top: 0.5rem;
    margin-bottom: 0;
  }
  .client-info img {
    width: 10rem;
    height: 10rem;
    object-fit: cover;
    border-radius: 50%;
    padding: 0.4rem;
    background-color: var(--site-bg-color);
    margin-bottom: 1.5rem;
    border: 0.3rem solid var(--site-primary-color);
  }
`
export default TestimonialItemStyle;
