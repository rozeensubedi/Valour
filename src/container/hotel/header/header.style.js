import styled from "styled-components";

const HeaderStyle = styled.div`
  .site-header.site-header-section {
    position: absolute;
    top: 0;
    z-index: 111;
    width: 100%;
    padding: 2.5rem 6rem;
    color: azure;
    border-bottom: 0.1rem solid #9b9b9b;
  }
  .section-header-wrapper {
    display: grid;
    gap: 2rem;
    grid-template-columns: auto auto auto;
  }
  .header-left-section ul,
  .section-header.header-right-section ul {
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
  .header-button {
    color: var(--site-alt-text-color);
    border: 0.1rem solid var(--site-alt-text-color);
    padding: 1rem 1.5rem;
  }
  @media screen and (max-width: 1100px) {
  .header-offcanvas-nav{
  display: flex;
  justify-content: space-between;
  }
  .section-header > ul{
  display: none;
  }
}
`

export default HeaderStyle