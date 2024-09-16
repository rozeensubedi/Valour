import styled from "styled-components"

const TestimonialItemStyle = styled.div`
  .client-info {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    align-items: center;
  }
  .client-info img {
    height: 8rem;
    width: 8rem;
    border-radius: 100%;
    object-fit: cover;
  }
  .client-info-content h3 {
    font-size: var(--site-font-size-normal);
    margin-bottom: 0.5rem;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    line-height: 1.4;
    font-weight: 500;
  }
  .client-info-content p {
    font-size: 1.3rem;
    font-weight: 300;
    text-transform: uppercase;
  }
`
export default TestimonialItemStyle
