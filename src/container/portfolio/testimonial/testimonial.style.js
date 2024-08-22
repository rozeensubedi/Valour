import styled from "styled-components"

const TestimonialStyle = styled.section`
text-align: center;
  .testimonial-profile,
  .testimonial-content-info,
  .rating, .arrow-btn > .custom-button {
    box-shadow: 5px 5px 15px #d1d9e6, -5px -5px 15px #ffffff;
    background: linear-gradient(145deg, #e2e8ec, #ffffff);
    border-radius: 1rem;
  }
    .arrow-btn > button:hover{
    background: linear-gradient(145deg, #fff, #000);
    }
  .swiper {
    padding-bottom: 3rem;
  }
  .swiper-pagination {
    bottom: 0;
  }
  .swiper-pagination-bullet {
    height: 1.5rem;
    width: 1.5rem;
  }
  .swiper-pagination-bullet:after {
    background: transparent;
  }
  .testimonial-profile,
  .testimonial-content-info {
    padding: 3rem;
  }
  .testimonial-image {
    border-radius: 1rem;
  }
  .company-name {
    color: var(--site-primary-color);
  }
  .testimonial-name {
    font-weight: 800 !important;
  }
  .designation {
    font-size: var(--site-font-size-small);
  }
  .testimonial-content {
    padding: 2.5rem;
  }
  .time {
    font-size: var(--site-font-size-small);
  }
  .rating {
    padding: 1rem 0.5rem;
    text-align: center;
  }
  .testimonial-item {
    padding: 2rem;
  }

  .testimonial-content-header {
    border-bottom: 2px solid #e4e4e4;
  }
  .testimonial-content-header .column {
    align-self: center;
  }
  .testimonial-content-review {
    padding-top: 5rem;
    font-size: var(--site-font-size-small);
  }
  .testimonial-item > .column-row > .column {
    align-self: flex-end;
  }
  .arrow-btn {
    position: absolute;
    top: 0;
    right: 1.5rem;
    z-index: 10;
    display: flex;
    gap: 2rem;
  }
`
export default TestimonialStyle
