import styled from "styled-components";

const TestimonialStyle = styled.section`
  .testimonial-rate ul {
    margin: 0;
    display: flex;
    gap: 1.5rem;
  }
  .testimonial-content-detail {
    padding: 2rem 3rem;
    margin-top: 2rem;
    border-radius: 2rem;
    border: 0.1rem solid #eeee;
  }
  .testimonial-content-detail h3 {
    font-weight: 500;
  }
  .site-testimonial-section .column-6{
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
  .testimonial-author-content p {
    margin: 0;
  }
`

export default TestimonialStyle