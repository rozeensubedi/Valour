import styled from "styled-components"

const ContactUsStyle = styled.section`
  .section-header .site-title {
    color: transparent;
    -webkit-text-stroke: 0.1rem var(--site-primary-color);
    text-transform: uppercase;
    font-family: var(--site-font-family-general);
    font-size: 10rem;
    margin: 0;
  }
  .contact-section-image {
    height: 60rem;
    width: 100%;
  }
  .contact-section-image img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .site-contact-section .wrapper {
    border: 0.3rem solid #f6f3fc;
    border-radius: 2rem;
    background: linear-gradient(90deg, #eaeef1 10%, #ecf0f3 100%);
    padding: 8rem 8rem 0;
    position: relative;
    z-index: 1;
    overflow: hidden;
    box-shadow: 0 0 9px 0 rgb(109 117 143 / 5%);
  }
  .site-contact-section .wrapper:after {
    position: absolute;
    right: 0;
    bottom: -10rem;
    content: "";
    height: 60rem;
    width: 60rem;
    background: linear-gradient(
      90deg,
      var(--site-secondary-color) 0%,
      var(--site-primary-color) 100%
    );
    z-index: -1;
    border-radius: 50%;
    filter: blur(140px);
    opacity: 0.7;
  }
  .form-group input,
  .form-group textarea {
    background-color: var(--site-bg-color);
    border: 0.1rem solid #e2e2e2;
    box-shadow: none;
    padding: 2rem;
    font-size: 1.4rem;
    outline: none;
    margin-bottom: 3rem;
  }
  @media only screen and (max-width: 767px) {
    .section-header .site-title {
      font-size: 5rem;
    }
  }
  @media only screen and (max-width: 1200px) {
    .site-contact-section .wrapper {
      padding: 4rem 4rem 0;
    }
    .contact-section-image {
      height: 100%;
    }
  }
`

export default ContactUsStyle
