import styled from "styled-components"

const DomainListStyle = styled.div`
  .domain-section-content h3 {
    border-bottom: 0.1rem solid rgb(237 237 237);
    color: #808080;
    font-size: 2.3rem;
    font-weight: 300;
    padding-bottom: 3rem;
    margin-bottom: 3rem;
    line-height: normal;
  }

  .domain-section-content h3 > span {
    color: #121212;
    font-weight: 600;
  }

  .domain-list {
    margin: 0 0 2rem 0;
    padding: 0;
  }

  .domain-list li {
    border-bottom: 0.1rem solid rgb(237 237 237);
    padding: 3rem 0;
    width: 100%;
    display: flex;
    justify-content: space-between;
  }

  .domain-list span {
    font-size: var(--site-font-size-small);
    font-weight: 500;
    line-height: 3.2rem;
  }

  .domain-list a {
    display: inline-block;
    line-height: 16px;
    color: var(--site-alt-text-color);
    transition: all 300ms linear;
  }
`
export default DomainListStyle
