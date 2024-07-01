import styled from "styled-components"

const TestimonialStyleWrapper = styled.section`
  .site-section.site-testimonial-section {
    padding-top: 10rem;
  }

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
    padding: 3rem;
    min-height: 47rem;
  }
  .review-stars > svg {
    margin-right: 0.5rem;
  }
  .review-text {
    margin-bottom: -0.5em;
    margin: 0 0 18px 0;
    color: #788094;
    line-height: 1.75;
    display: -webkit-box;
    -webkit-line-clamp: 6;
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
    font-size: 1.4rem;
    margin-top: 0.5rem;
    margin-bottom: 0;
  }
  .client-info img {
    width: 10rem;
    height: 10rem;
    object-fit: cover;
    border-radius: 50%;
    margin-bottom: 1.5rem;
  }
`
export default TestimonialStyleWrapper
