import styled from "styled-components"

const HeaderStyle = styled.header`
  .site-header-section {
    padding: 1.5rem 8rem;
  }
  .site-header-section .site-header-wrapper,
  .site-header-section .wrapper-fluid {
    padding: 0;
  }
  .header-section.header-section-middle ul {
    display: flex;
    gap: 4rem;
    row-gap: 1rem;
    align-items: center;
    flex-wrap: wrap;
    font-weight: 500;
    margin: 0;
  }
  .section-header.header-center-section ul a {
    color: var(--site-text-color);
    font-size: 1.8rem;
  }
  .sticky {
    position: fixed;
    top: 0;
    width: 100%;
    background: var(--site-bg-color);
    z-index: 10;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.5s ease-in-out;
  }
  .hamburger-menu svg {
    color: var(--site-text-color);
  }
  @media only screen and (max-width: 1600px) {
    .site-header-section {
      padding-left: 5rem;
      padding-right: 5rem;
    }
  }
  @media only screen and (min-width: 501px) {
    .header-section-left .brand-logo img {
      max-height: 6rem;
    }
  }
  @media only screen and (max-width: 500px) {
    .site-header-section {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }
`

export default HeaderStyle
