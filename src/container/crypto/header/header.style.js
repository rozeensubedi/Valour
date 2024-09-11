import styled from "styled-components"

const HeaderStyle = styled.header`
  position: relative;
  z-index: 10;
  .site-header.site-header-section {
    padding: 2rem 8rem;
  }
  .site-header-section .wrapper-fluid {
    padding: 0;
  }
  .header-section.header-section-middle ul {
    display: flex;
    gap: 6rem;
    row-gap: 1rem;
    align-items: center;
    flex-wrap: wrap;
    font-weight: 500;
    margin: 0;
  }
  .section-header.header-center-section ul a {
    color: var(--site-text-color);
  }
  .site-offcanvas svg {
    color: var(--site-text-color);
  }
  .header-section-right button:hover,
  .header-section-right button:active,
  .header-section-right button:focus {
    color: var(--site-text-color);
  }
  .header-section-right button {
    padding: 1.7rem 3rem;
  }

  @media only screen and (max-width: 1600px) {
    .site-header.site-header-section {
      padding-left: 5rem;
      padding-right: 5rem;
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
