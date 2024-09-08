import styled from "styled-components"

const FooterStyle = styled.footer`
  .site-section.site-footer-section {
    background: #222328;
    color: var(--site-alt-text-color);
  }
  .footer-branding .brand-logo img {
    max-height: 6rem;
    max-width: 32rem;
    height: inherit;
    width: inherit;
  }
  .button.button-outline {
    align-items: center;
    border-color: var(--site-primary-color);
    border-width: 0.2rem;
    display: inline-flex;
    background-color: transparent;
    gap: 1.3rem;
    justify-content: center;
  }
  .button.button-outline:hover {
    border-width: 0.2rem;
    border-color: var(--site-secondary-color);
  }
  .footer-list .site-title {
    color: var(--site-alt-text-color);
    text-transform: capitalize;
  }
  .footer-list > div {
    padding: 0.5rem 0;
    gap: 1rem;
    display: flex;
    align-items: center;
    color: var(--site-link-color);
  }
  .footer-list li {
    padding: 0.5rem 0;
  }
  .footer-bottom {
    border-top: 0.1rem solid rgba(182, 182, 182, 0.3);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 4rem;
  }
  .footer-bottom p{
    margin: 0;
  } 
  .footer-bottom .footer-bottom-left {
    display: flex;
    gap: 3rem;
    align-items: center;
  }
  .footer-bottom .footer-bottom-left a:not(:hover) {
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 991px) {
    .footer-bottom {
      flex-direction: column;
      gap: 2rem;
    }
  }
`

export default FooterStyle
