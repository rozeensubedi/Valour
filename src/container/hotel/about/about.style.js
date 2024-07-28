import styled from "styled-components"

const AboutStyle = styled.section`
  .site-section.site-about-section {
    padding-top: 0;
  }
  .site-about-section .wrapper-fluid {
    padding: 0 15rem;
  }
  .site-about-section h2{
    text-transform: uppercase;
  }
  .line-quote {
    position: relative;
    display: inline-block;
    background-color: #c6b9b9;
    width: 0.1rem;
    height: 15rem;
    margin: 6rem 0 3rem;
  }
  .about-image img {
    width: 100%;
    height: 50rem;
    object-fit: cover;
  }
  .about-image {
    position: relative;
    -webkit-animation: bounce-y 10s infinite linear;
    animation: bounce-y 10s infinite linear;
    z-index: 12;
  }
  .about-left-image {
    margin-right: -6rem;
  }
  .about-right-image {
    margin-left: -6rem;
    margin-bottom: -10rem;
  }
  .site-about-section .column-3 {
    align-self: center;
  }
  .site-about-section .column-3:last-child {
    align-self: end;
  }
  .site-about-section .about-content-detail {
    background-color: #f3f1f1;
    padding: 0 18rem 18rem;
    text-align: center;
  }
  
  @media only screen and (max-width: 992px) {
    .site-about-section .wrapper-fluid {
      padding: 0 4rem;
    }
    .about-left-image,
    .about-right-image {
      margin-right: 0;
      margin-left: 0;
    }
    .site-about-section .about-content-detail {
      padding: 0 5rem 6rem;
    }
    .about-image img {
      height: 30rem;
    }
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .site-about-section .wrapper-fluid {
      padding: 0 5rem;
    }
    .site-about-section .about-content-detail {
      padding: 0 6rem 8rem;
    }
    .about-image img {
      height: 30rem;
    }
  }
  @media only screen and (min-width: 1201px) and (max-width: 1500px) {
    .site-about-section .wrapper-fluid {
      padding: 0 10rem;
    }
    .site-about-section .about-content-detail {
      padding: 0 8rem 10rem;
    }
    .about-image img {
      height: 40rem;
    }
  }
  @media only screen and (min-width: 1501px) and (max-width: 1800px) {
    .site-about-section .wrapper-fluid {
      padding: 0 8rem;
    }
    .site-about-section .about-content-detail {
      padding: 0 12rem 15rem;
    }
    .about-image img {
      height: 45rem;
    }
  }

  @keyframes bounce-y {
    0% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
    50% {
      -webkit-transform: translateY(30px);
      transform: translateY(30px);
    }
    100% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
  }
  }
`

export default AboutStyle
