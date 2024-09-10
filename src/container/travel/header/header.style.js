import styled from "styled-components"

const HeaderStyle = styled.header`
  .site-header.site-header-section {
    padding: 1rem 10rem 2rem;
  }
  .header-section.header-section-middle ul,
  .header-section.header-section-right ul {
    display: flex;
    gap: 4rem;
    row-gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
    font-weight: 500;
    margin: 0;
  }
  .site-header-section .wrapper-fluid {
    padding: 0;
  }
  .header-branding .brand-logo img {
    max-height: 6.5rem;
  }
  .header-section .site-offcanvas svg {
    color: var(--site-text-color);
  }
  @media only screen and (max-width: 1600px) {
    .site-header.site-header-section {
      padding-left: 4rem;
      padding-right: 4rem;
    }
  }
  @media only screen and (max-width: 500px) {
    .site-header.site-header-section {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }
  @media only screen and (max-width: 467px) {
    .header-branding .brand-logo img {
      height: 100%;
      width: 100%;
    }
  }
`

export default HeaderStyle
