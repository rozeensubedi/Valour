import styled from "styled-components";

const TestimonialStyle = styled.section`
  .testimonial-rate ul {
    margin: 0;
    display: flex;
    gap: 1.5rem;
  }
  .testimonial-content-detail {
    border: 0.1rem solid #eeee;
    border-radius: 2rem;
    min-height: 42rem;
    padding: 2rem 3rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .testimonial-content-detail h3 {
    font-weight: 600;
  }
  .site-testimonial-section .column-6 {
    align-self: center;
  }
  .testimonial-author-image img {
    width: 8rem;
    height: 8rem;
    object-fit: cover;
    border-radius: 50%;
  }
  .testimonial-author-content {
    display: flex;
    gap: 2rem;
    align-items: center;
    padding-top: 2rem;
    border-top: 0.1rem solid #eeee;
  }
  .testimonial-section-swiper .swiper {
    padding-bottom: 6rem;
  }
  @media only screen and (max-width: 991px) {
    .testimonial-section-image {
      text-align: center;
    }
  }
`

export default TestimonialStyle