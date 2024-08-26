import styled from "styled-components"

const IntroToUsStyle = styled.section`
  .site-intro-section .column-6 {
    align-self: center;
  }
  .intro-feature-list h3 {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .site-intro-section .section-header {
    color: #888e9e;
  }
  .intro-feature-list svg {
    align-items: center;
    background: var(--site-primary-color);
    display: flex;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    padding: 0.5rem;
    fill: var(--site-alt-text-color);
    border-radius: 50%;
  }
  .intro-image-content {
    text-align: center;
    height: 55rem;
  }
  .intro-image-content img {
    object-fit: cover;
  }
  .intro-feature-content p {
    padding-left: 4rem;
  }
  @media only screen and (min-width: 992px) {
    .intro-image-content {
      text-align: right;
    }
    .intro-feature-content {
      padding-bottom: 2rem;
    }
  }
`

export default IntroToUsStyle
