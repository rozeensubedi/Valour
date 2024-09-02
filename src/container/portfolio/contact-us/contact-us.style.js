import styled from "styled-components"

const ContactUsStyle = styled.section`
  background-color: #ecf0f3;
  padding: 5rem 0;
  margin: 9rem 0;
  .section-header .site-title {
    color: transparent;
    -webkit-text-stroke: 0.1rem var(--site-primary-color);
    text-transform: uppercase;
    font-family: var(--site-font-family-general);
    font-size: 10rem;
    margin: 0;
  }
  .site-contact-section .wrapper {
    border: 3px solid rgba(255, 255, 255, 0.6);
    border-radius: 2rem;
    background: linear-gradient(90deg, #ffffff 20%, #ecf0f3 100%);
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
    background: linear-gradient(-90deg, #ffffff 20%, #ecf0f3 100%);
    border: 0.1rem solid #e7e7e7;
    box-shadow: none;
    padding: 2rem;
    font-size: 1.4rem;
    outline: none;
    margin-bottom: 2rem;
  }
`

export default ContactUsStyle
