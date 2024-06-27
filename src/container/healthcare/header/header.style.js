import styled from "styled-components"

const HeaderStyle = styled.div`
  .top-right-content ul {
    display: flex;
    gap: 2rem;
    align-items: center;
    list-style: none;
    margin: 0;
  }
  .top-right-content svg {
    color: var(--site-alt-text-color);
  }
  .top-header-section {
    background-color: var(--site-secondary-color);
    padding: 2rem 0;
  }
`
export default HeaderStyle
