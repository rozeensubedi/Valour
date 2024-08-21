import styled from "styled-components"

const FooterStyle = styled.footer`
  .footer-top {
    padding: 10rem 0;
  }
  .footer-branding .brand-logo img {
    max-height: 6rem;
    max-width: 32rem;
    height: inherit;
    width: inherit;
  }
  .footer-top p {
    padding-right: 4rem;
    margin-bottom: 0;
  }
  .footer-top li {
    padding-bottom: 0.5rem !important;
    margin-bottom: 0.5rem !important;
  }
  .footer-top ul {
    margin: 0;
  }
  .footer-top span {
    display: block;
  }
  .footer-bottom {
    background: var(--site-primary-color);
    padding: 2rem 0;
    text-align: center;
    font-size: var(--site-font-size-small);
    color: var(--site-alt-text-color);
  }
  .footer-bottom p {
    margin: 0;
  }
`

export default FooterStyle
