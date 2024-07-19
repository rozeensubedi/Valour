import styled from "styled-components";

const HeaderStyle = styled.div`
  .site-header-section .wrapper-fluid {
    padding: 0 5rem;
  }
  .section-header-wrapper {
    display: grid;
    gap: 2rem;
    grid-template-columns: auto auto auto;
  }
  .header-left-section ul {
    display: flex;
    gap: 4rem;
    align-items: center;
    justify-content: space-between;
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
`

export default HeaderStyle