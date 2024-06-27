import styled from "styled-components"

const HeaderStyle = styled.div`
  .top-header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .top-right-content ul {
    display: flex;
    gap: 2rem;
    align-items: center;
    list-style: none;
    margin: 0;
  }
  .top-left-content ul {
    display: flex;
    gap: 3rem;
    list-style: none;
    align-items: center;
    color: var(--site-alt-text-color);
    margin: 0;
  }
  .top-left-content .icons-items {
    width: 2rem;
    height: 2rem;
  }
  .top-left-content li {
    display: flex;
    gap: 1rem;
    align-items: center;
    font-size: 1.6rem;
  }
  .top-right-content svg {
    color: var(--site-alt-text-color);
  }
  .top-right-content li a {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    cursor: pointer;
  }
  .top-header-section {
    background-color: var(--site-secondary-color);
    padding: 1.2rem 0;
  }
  .header-section-wrapper {
    display: grid;
    gap: 3rem;
    align-items: center;
    grid-template-columns: auto 1fr auto;
    justify-content: space-between;
    padding: 2.5rem 0;
  }
  .header-section {
    display: flex;
    align-items: center;
  }
  .header-left-content {
    justify-content: left;
  }
  .header-center-content {
    justify-content: center;
  }
  .header-right-content {
    justify-content: right;
  }
  .header-center-content ul{
    display: flex;
    gap: 2rem;
    align-items: center;
    list-style: none;
    margin: 0;
  } 
  .header-center-content a{
    font-size: 1.7rem;
    font-weight: 600;
  }
  .header-left-content h2{
    font-size: 4.5rem;
    letter-spacing: 0.2rem;
  }
  .header-right-content svg{
    width: 3rem;
    height: 3rem;
    margin-right: 2rem;
  }
`
export default HeaderStyle
