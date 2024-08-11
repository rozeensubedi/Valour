import styled from "styled-components"

const AboutStyle = styled.section`
  .about-image-one img {
    width: 100%;
    height: 55rem;
    object-fit: cover;
    border-radius: 2rem;
  }
  .about-image-two img {
    width: 60%;
    height: 30rem;
    object-fit: cover;
    border-radius: 2rem;
    border: 1rem solid #fff;
  }
  .about-image-two {
    position: absolute;
    bottom: -8rem;
    left: 0;
  }
  .about-image-one {
    margin-left: 8rem;
    margin-right: 8rem;
  }
  .about-featured-detail ul {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0;
  }
  .about-featured-detail li {
    display: flex;
    align-items: center;
    gap: 2rem;
    font-size: 2rem;
    font-weight: 600;
  }
  .about-featured-detail .featured-icons {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 4rem;
    background: orange;
    border-radius: 50%;
    padding: 1rem;
    color: #fff;
  }
`

export default AboutStyle
