import styled from "styled-components"

const AboutStyle = styled.section`
  .site-section.site-about-section {
    background-color: #f6f9ff;
  }
  .about-left-content {
    display: flex;
    gap: 3rem;
  }
  .about-image-one,
  .about-image-two {
    width: 50%;
    align-self: center;
  }
  .site-about-section .column-6:last-child {
    align-self: center;
  }
  .about-image-one img {
    width: 100%;
    height: 28rem;
    border-radius: 1rem;
    object-fit: cover;
    margin-bottom: 3rem;
  }
  .about-image-one img:last-child {
    margin-bottom: 0;
  }
  .about-image-two img {
    width: 100%;
    height: 45rem;
    border-radius: 1rem;
    object-fit: cover;
  }
  .about-right-content {
    padding-left: 5rem;
  }
  .about-section-feature ul {
    margin: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    justify-content: space-between;
    margin-bottom: 2rem;
  }
  .about-section-feature svg {
    fill: var(--site-primary-color);
  }
  .about-section-feature li {
    width: 50%;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding-bottom: 1rem;
    font-size: var(--site-font-size-normal);
  }
    .about-section-feature .button{
      border-radius: 0.4rem;
    }
  @media only screen and (max-width: 991px) {
    .about-right-content {
      padding-left: 0;
  }
  @media only screen and (max-width: 767px) {
    .about-image-one {
      display: none;
  }
    .about-image-two {
      width: 100%;
  }
`
export default AboutStyle
