import styled from "styled-components"

const AboutStyle = styled.section`
  .site-section.site-about-section {
    padding: 15rem 0 10rem;
  }
  .about-image,
  .about-left-content {
    position: relative;
  }
  .about-image img {
    width: 100%;
    object-fit: cover;
  }
  .about-image-one img {
    height: 55rem;
  }
  .about-image-one:before {
    content: "";
    position: absolute;
    top: -2rem;
    left: -2.5rem;
    width: 95%;
    height: 95%;
    background-color: rgb(244, 239, 255);
    z-index: -1;
  }
  .about-image-two:after {
    content: "";
    position: absolute;
    bottom: -2rem;
    right: -2.5rem;
    width: 90%;
    height: 90%;
    background-color: rgb(244, 239, 255);
    z-index: -1;
  }
  .about-image-two:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    border-top: 1.3rem solid #fff;
    border-left: 1.3rem solid #fff;
  }
  .about-image-two img {
    height: 40rem;
  }
  .about-image.about-image-one {
    margin-right: 20rem;
  }
  .site-about-section .column-6:last-child {
    align-self: center;
  }
  .about-image-two {
    position: absolute;
    bottom: -10rem;
    right: 8rem;
    width: 55%;
  }
  .about-feature-details {
    display: flex;
    gap: 3rem;
    align-items: baseline;
    margin-bottom: 2rem;
    padding-left: 6rem;
  }
  .about-feature-details .featured-icons img {
    width: 14rem;
    height: 9rem;
    background: linear-gradient(90deg, #5a1ccb -2.17%, #815edc 100%);
    border-radius: 5rem 0.6rem 0.6rem 0.6rem;
    padding: 1rem;
    object-fit: contain;
  }
  @media only screen and (max-width: 1200px) {
    .about-right-content {
      padding-top: 13rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .about-image-two {
      position: relative;
      bottom: 0;
      right: 0;
      width: 100%;
    }
    .about-image.about-image-one {
      margin-right: 0;
    }
      .about-right-content {
      padding-top: 4rem;
    }
    .about-image-two:before {
      border-left: none;
    }
    .about-feature-details{
       padding-left: 0;
    }
`
export default AboutStyle
