import styled from "styled-components"

const AboutStyle = styled.section`
  .about-feature-list ul {
    display: grid;
    row-gap: 1rem;
    grid-template-columns: auto auto;
    margin: 0;
  }
  .site-about-section .column-6 {
    align-self: center;
  }
  .about-image-content {
    text-align: center;
  }
  .about-feature-list li {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin: 0;
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 0.4rem;
  }
  @media only screen and (min-width: 1201px) {
    .site-about-section .column-6:last-child {
      padding-left: 4rem;
    }
  }
  @media only screen and (max-width: 767px) {
    text-align: center;
    .about-feature-list ul {
      grid-template-columns: 1fr;
    }
  }
`

export default AboutStyle
