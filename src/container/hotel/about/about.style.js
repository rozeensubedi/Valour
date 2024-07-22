import styled from "styled-components"

const AboutStyle = styled.div`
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
  .site-about-section .column-6 {
    background-color: #f3f1f1;
    padding: 0 20rem 18rem;
    text-align: center;
  }
  .about-button{
    text-transform: uppercase;
    border-bottom: 0.1rem solid;
    padding: 1rem 2rem;
    margin-top: 2rem;
    display: inline-block;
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
