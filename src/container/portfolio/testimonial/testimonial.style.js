import styled from "styled-components"

const TestimonialStyle = styled.section`
  .testimonial-profile,
  .testimonial-content-info,
  .rating {
    box-shadow: 5px 5px 15px #d1d9e6, -5px -5px 15px #ffffff;
    background: linear-gradient(145deg, #e2e8ec, #ffffff);
    border-radius: 1rem;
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
    .testimonial-item > .column-row > .column{
    align-self: flex-end;
    }
`
export default TestimonialStyle
