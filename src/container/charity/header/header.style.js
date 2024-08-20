import styled from "styled-components"

const HeaderStyle = styled.header`
 .site-header-section{
    padding: 2rem 8rem;
    margin-bottom: 7rem;
 }
 .section-header-wrapper {
    display: grid;
    gap: 4rem;
    grid-template-columns: auto auto auto;
  }
  .section-header {
    display: flex;
    align-items: center;
  }
  .section-header.header-left-section {
    justify-content: left;
  }
  .section-header.header-center-section {
    justify-content: center;
  }
  .section-header.header-right-section {
    justify-content: right;
  }
  .section-header.header-center-section ul {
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
    .sticky{
    position: fixed;
    top: 0;
    width: 100%;
    background: var(--site-bg-color);
z-index: 10;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.5s ease-in-out;

    }
  .hamburger-menu svg{
  color: #000;
  }
  

  @media only screen and (max-width: 991px) {
    .header-center-section,
    .site-button {
      display: none;
    }
    .section-header-wrapper {
      grid-template-columns: auto auto;
    }
  }
  @media only screen and (max-width: 1600px) {
    .site-header-section {
      padding-left: 5rem;
      padding-right: 5rem;
    }
`

export default HeaderStyle
