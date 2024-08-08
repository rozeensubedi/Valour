import styled from "styled-components"

const HeaderStyle = styled.header`
  .site-header.site-header-section {
    padding: 3rem 10rem 4rem;
  }
  .section-header.header-center-section ul,
  .section-header.header-right-section ul {
    display: flex;
    gap: 3rem;
    row-gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
    font-weight: 500;
    margin: 0;
  }
  .section-header-wrapper {
    display: grid;
    gap: 5rem;
    align-items: center;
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
.site-offcanvas > button.hamburger-menu > svg{
color: #000 !important;
}

  

  @media only screen and (max-width: 1600px) {
    .site-header.site-header-section {
      padding-left: 4rem;
      padding-right: 4rem;
    }
  }
  @media only screen and (max-width: 991px) {
    .section-header.header-center-section,
    .section-header.header-right-section ul {
      display: none;
    }
    .section-header-wrapper {
      grid-template-columns: auto auto;
    }
  }
`

export default HeaderStyle
