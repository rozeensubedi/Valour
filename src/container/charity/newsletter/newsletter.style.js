import styled from "styled-components"

const NewsletterStyle = styled.section`
  .site-section.site-newsletter-section {
    background-color: var(--site-primary-color);
    color: var(--site-alt-text-color);
    padding: 0 !important;
  }
  .site-newsletter-section .wrapper-fluid {
    padding: 0;
  }
  .site-newsletter-section .column-6 {
    align-self: center;
  }
  .newsletter-content-image {
    position: relative;
  }
  .newsletter-content-image img {
    width: 100%;
    height: 40rem;
    object-fit: cover;
  }
  .newsletter-content-image:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--site-secondary-bg-color);
    opacity: 0.25;
  }
  .newsletter-content-right {
    padding-left: 6rem;
    padding-right: 6rem;
  }
  form {
    display: flex;
    align-items: stretch;
    background: var(--site-secondary-bg-color);
  }
  .button {
    background: var(--site-secondary-bg-color);
    border: none;
    color: var(--site-alt-text-color);
    border-radius: 0;
  }
  input[type="email"] {
    padding: 1rem;
    margin: 0;
    font-size: var(--site-font-size-normal);
    border: none;
    border-radius: 0;
    outline: none;
  }
  @media only screen and (min-width: 768px) and (max-width: 991px) {
    .newsletter-content-right {
      padding-left: 3rem;
      padding-right: 3rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .newsletter-content-right {
      padding: 6rem;
    }
    .newsletter-content-image img {
      width: 100%;
      height: 30rem;
      object-fit: cover;
    }
  }
`

export default NewsletterStyle
