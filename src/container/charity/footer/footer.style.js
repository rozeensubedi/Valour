import styled from "styled-components"

const FooterStyle = styled.footer`
  .site-section.site-footer-section {
    background: #222328;
    color: var(--site-alt-text-color);
  }
  a.button {
    background: transparent;
    font-size: var(--site-font-size-normal);
    font-weight: 500;
    border-width: 2px !important;
    border-radius: 3.1rem;
    transition: all 0.4s ease-in-out;
    color: var(--site-alt-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 1.3rem;
  }
  a.button:hover {
    background: var(--site-primary-color);
    border-color: var(--site-primary-color);
  }
  .button:hover.button svg {
    color: var(--site-alt-text-color) !important;
  }
  .footer-bottom .column {
    align-self: center;
  }
  .footer-bottom {
    border-top: 0.1rem solid #686868;
    padding-top: 3rem;
  }
  p {
    margin: 0 !important;
    padding: 1rem 0;
  }
  ul,
  li {
    margin-left: 0.3rem !important;
  }
  .footer-bottom a {
    display: inline-block;
  }
    .footer-bottom p{
    text-align: right;
    }
  .footer-bottom > div > div > a {
    padding: 0 2.8rem;
  }
  .footer-bottom > div > div > span:first-child {
    border-right: 0.1rem solid #686868;
  }
    .footer-list > div{
    padding: 1rem 0;
    gap: 1rem;
    display: flex;
    align-items: center;
    }
`

export default FooterStyle
