import styled from "styled-components"

export const FooterStylingWrapper = styled.div`
  .site-footer-section {
    padding: 15rem 0 10rem 0;
    background-color: #000;
    color: var(--site-alt-text-color);
  }
  .site-footer-section .site-title-medium {
    word-spacing: 0.8rem;
    margin-bottom: 2rem;
  }
  .site-footer-section p {
    padding-right: 2rem;
  }
  .footer-list {
    margin-bottom: 0;
    padding-left: 0;
    list-style-type: none;
    margin-left: 0 !important;
  }
  .footer-list li {
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .footer-list a {
    color: var(--site-alt-text-color);
    display: inline-block;
    outline: 0 !important;
  }
`
