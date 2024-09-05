import styled from "styled-components"

const MySkillsStyle = styled.section`
  .skill-section-swiper .swiper {
    padding-bottom: 6rem;
  }
  .skill-inner-contnet {
    border-radius: 2rem;
    padding: 3rem;
    background-color: #d4cce4;
    border: 0.1rem solid transparent;
    margin-bottom: 1rem;
    transition: 0.6s;
  }
  .skill-content-image {
    height: 8rem;
    width: 100%;
    margin-bottom: 2rem;
  }
  .skill-content-image img {
    height: 100%;
    filter: grayscale(50%);
    transition: 0.3s;
  }
  .skill-percentage {
    color: #747779;
    font-size: 2.5rem;
    font-weight: 700;
    line-height: 1;
    transition: all 0.4s ease-in-out 0s;
  }
  .skill-section-content p {
    color: var(--site-primary-color);
    font-weight: 400;
    font-size: var(--site-font-size-small);
    margin: 0;
  }
  .skill-section-content:hover .skill-content-image img {
    filter: grayscale(0%);
    transform: scale(1.1);
  }
  .skill-section-content:hover .skill-inner-contnet {
    background-color: var(--site-secondary-color);
  }
  .skill-section-content:hover .skill-percentage {
    color: var(--site-primary-color);
  }
`

export default MySkillsStyle
