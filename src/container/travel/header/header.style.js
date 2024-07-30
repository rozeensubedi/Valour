import styled from "styled-components";

const HeaderStyle = styled.div`
  .site-header.site-header-section {
    padding: 3rem 15rem 4rem;
  }
  .section-header.header-center-section ul,
  .section-header.header-right-section ul {
    display: flex;
    gap: 3rem;
    align-items: center;
    justify-content: space-between;
    margin: 0;
  }
  .section-header-wrapper {
    display: grid;
    gap: 2rem;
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
`

export default HeaderStyle