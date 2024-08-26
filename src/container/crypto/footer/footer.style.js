import styled from "styled-components"

const FooterStyle = styled.footer`
  .footer-bottom {
    border-top: 0.1rem solid #262933;
    padding-top: 4rem;
  }
  .footer-branding .brand-logo img {
    max-height: 9rem;
    max-width: 32rem;
    height: inherit;
    width: inherit;
  }
  .footer-bottom .column-4 {
    display: flex;
    gap: 2rem;
    align-items: center;
    justify-content: end;
  }
  .footer-bottom p {
    margin: 0;
    padding: 0;
  }
  ul {
    margin: 0;
  }
  @media only screen and (max-width: 767px) {
    .footer-bottom .column-4 {
      justify-content: start;
    }
  }
`

export default FooterStyle
