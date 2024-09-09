import styled from "styled-components"

const HeaderStyle = styled.section`
  .site-header-section {
    padding: 1rem 13rem;
  }
  .site-header-section .wrapper-fluid {
    padding: 0;
  }
  .header-section-middle ul {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    align-items: center;
    font-weight: 600;
  }
  .header-section-middle li {
    padding: 0 2rem;
  }
   
  @media only screen and (min-width: 600px) {
    .site-header-section .header-branding .brand-logo img {
      max-height: 9rem;
    }
  }
  @media only screen and (max-width: 1600px) {
    .site-header-section {
      padding: 1rem 5rem;
    }
  }
`

export default HeaderStyle
