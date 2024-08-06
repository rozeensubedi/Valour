import styled from "styled-components";

const AboutStyle = styled.section`
  .about-feature-list ul {
    display: grid;
    row-gap: 1rem;
    grid-template-columns: auto auto;
    margin: 0;
  }
  .about-feature-list li {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin: 0;
  }
  .about-image-content {
    margin: 0 -8rem;
  }
  .about-content-detail {
    padding-left: 8rem;
  }
`

export default AboutStyle