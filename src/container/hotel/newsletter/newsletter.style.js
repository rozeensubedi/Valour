import styled from "styled-components"
import InputPlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp";

const NewsletterStyle = styled.section`
  .site-section.site-newsletter-section {
    position: relative;
    background-image: url(${InputPlaceholderLandscape});
    background-position: top center;
    background-size: cover;
    color: var(--site-alt-text-color);
    z-index: 1;
  }

  .site-newsletter-section .site-title{
      color: var(--site-alt-text-color);

  }

  .site-section.site-newsletter-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--site-secondary-bg-color);
    opacity: 0.4;
    z-index: -1;
  }
  .newsletter-left-content,
  .newsletter-right-content {
    display: flex;
    gap: 2rem;
    align-items: center;
  }
  .newsletter-right-content input[type="email"] {
    width: 72%;
    margin: 0;
  }
  .site-newsletter-section .column-6 {
    align-self: center;
  }
  input[type="email"],
  input[type="email"]:focus {
    outline: none;
    border: none;
    background-color: transparent;
    font-size: var(--site-font-size-small);
    border-radius: 0;
    border-bottom: 0.1rem solid var(--site-bg-color);
    padding: 1rem 0;
  }
  input::placeholder,
  input {
    color: var(--site-alt-text-color);
  }
  input[type="submit"] {
    padding: 1.6rem 2rem;
  }
`

export default NewsletterStyle
