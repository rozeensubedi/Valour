import styled from "styled-components"

const FooterStyle = styled.footer`
  margin-top: 9rem;
  background: var(--site-secondary-color);
  text-align: center;
  .footer-branding .brand-logo img {
    max-height: 6rem;
    max-width: 32rem;
    height: inherit;
    width: inherit;
    margin-bottom: 5rem;
  }
  .footer-menu {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: center;
    justify-content: center;
  }
  .footer-menu a {
    color: var(--site-alt-text-color);
    font-size: 1.8rem;
    padding: 0 2rem;
    font-weight: 500;
  }
  .footer-bottom p,
  .footer-bottom p a {
    margin: 0;
    color: var(--site-alt-text-color);
  }
`

export default FooterStyle
