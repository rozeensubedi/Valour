import styled from "styled-components"

export const FooterStylingWrapper = styled.div`
  .site-footer-section {
    background: var(--site-seconadary-bg-color);
    color: var(--site-alt-text-color);
  }

  .site-footer-section .site-title-medium {
    word-spacing: 0.8rem;
    margin-bottom: 2rem;
  }

  .site-footer-section p {
    padding-right: 2rem;
  }

  .footer-logo {
    width: 100%;
    padding: 2rem 0;
  }
  .footer-logo > img {
    width: 35rem;
    object-fit: cover;
  }
  .footer-logo:after {
    content: "";
    width: 100%;
    display: block;
    height: 1rem;
    border-bottom: 1px solid #fff;
    border-right: 1px solid #fff;
    margin-top: 1rem;
  }
  .footer-bottom {
    padding: 2rem 0;
  }
  .column > p {
    text-align: right;
  }
  .quick-link-wrapper {
    display: flex;
    gap: 5rem;
    margin: 0;
    padding: 0;
  }
  .quick-link-item a,
  .column > p {
    font-weight: 200;
    transition: all 0.5s ease-in;
  }
  .footer-bottom a:hover {
    color: var(--site-primary-color);
    border-bottom: 1px solid var(--site-primary-color);
  }
  .quick-link-item {
    position: relative;
  }
  .quick-link-item:not(:first-child):before {
    content: ".";
    display: inline;
    position: absolute;
    left: -24px;

    background: none;
    border: none;
    -webkit-border-radius: 0;
    border-radius: 0;

    font-size: 16px;
    line-height: 1.5em;
    opacity: 1;
    color: inherit;
  }
  .column {
    align-self: center;
  }
  .footer-bottom * {
    color: #fff;
  }
  .column > p > a {
    border-bottom: 1px solid #fff;
  }

  @media only screen and (max-width: 1200px) {
    .column > p {
      text-align: left;
    }
  }
`
