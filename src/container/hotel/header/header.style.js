import styled from "styled-components"

const HeaderStyle = styled.div`
  .site-header.site-header-section {
    position: absolute;
    top: 0;
    z-index: 12;
    width: 100%;
    padding: 1rem 6rem;
    color: var(--site-alt-text-color);
    border-bottom: 0.1rem solid #9b9b9b;
  }
  .site-header-section .wrapper-fluid {
    padding: 0;
  }
  .site-header-section a {
    color: var(--site-alt-text-color);
  }
  .site-header-section .site-header-wrapper {
    grid-template-columns: auto auto auto;
  }
  .header-section.header-section-left ul,
  .header-section.header-section-right ul {
    display: flex;
    gap: 4rem;
    align-items: center;
    justify-content: space-between;
  }
  .header-section-right .button {
    background-color: transparent;
    border-color: var(--site-alt-text-color);
    padding: 1.5rem 2rem;
  }
  .hamburger-menu svg {
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 991px) {
    .site-header.site-header-section {
      padding-left: 3rem;
      padding-right: 3rem;
    }
  }
  @media only screen and (max-width: 467px) {
    .site-header-section .site-header-wrapper {
      grid-template-columns: auto auto;
    }
    .header-section.header-section-right {
      display: none;
    }
  }
`

export default HeaderStyle
