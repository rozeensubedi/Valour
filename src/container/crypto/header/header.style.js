import styled from "styled-components"

const HeaderStyle = styled.header`
position: relative;
z-index: 10;
  .site-header.site-header-section{
    padding: 2rem 8rem;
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
  }
  @media only screen and (max-width: 1600px) {
    .site-header.site-header-section {
      padding-left: 5rem;
      padding-right: 5rem;
    }
  }
`

export default HeaderStyle
