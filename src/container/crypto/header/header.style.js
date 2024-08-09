import styled from "styled-components"

const HeaderStyle = styled.header`
  .site-header.site-header-section {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    padding: 4rem 10rem;
    z-index: 10;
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
    .site-header.site-header-section {
      padding-left: 5rem;
      padding-right: 5rem;
    }
  }
`

export default HeaderStyle
