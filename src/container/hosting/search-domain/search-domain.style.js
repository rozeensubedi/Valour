import styled from "styled-components"

const SearchDomainStylingWrapper = styled.section`
  .site-section.site-search-section {
    padding-top: 5rem;
  }
  .search-section-content {
    padding: 8rem 20rem;
    text-align: center;
    color: var(--site-alt-text-color);
    background: linear-gradient(
      278deg,
      rgba(2, 0, 36, 1) 0%,
      rgba(68, 68, 247, 1) 0%,
      rgba(5, 109, 187, 1) 46%,
      rgba(0, 212, 255, 1) 89%
    );
    clip-path: polygon(
      0px 0,
      calc(100% - 60px) 0,
      100% 60px,
      100% calc(100% - 0px),
      calc(100% - 0px) 100%,
      60px 100%,
      0 calc(100% - 60px),
      0 0px
    );
  }
  .search-bar form {
    display: flex;
    flex-wrap: wrap;
    background: var(--site-bg-color);
    border-radius: 3rem;
    overflow: hidden;
    margin-bottom: 2rem;
  }
  .search-bar input {
    display: block;
    background: var(--site-bg-color);
    border: none;
    height: 6rem;
    padding-left: 2rem;
    width: 60%;
    border-radius: 0;
    color: #0e314c;
    font-size: var(--site-font-size-small);
    padding: 1rem 3rem;
    transition: 0.5s;
    line-height: 1.5;
    outline: none;
  }
  .domain-select {
    padding-right: 5.5rem;
    width: 20%;
  }
  .domain-select select {
    display: block;
    border: none;
    cursor: pointer;
    height: 6rem;
    padding: 0;
    width: 100%;
    outline: none;
    font-size: var(--site-font-size-small);
    line-height: 1.5;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  }
  .search-bar a {
    background-color: #18186a;
    cursor: pointer;
    border: none;
    border-radius: 3rem;
    box-shadow: unset !important;
    color: var(--site-alt-text-color);
    font-size: var(--site-font-size-small);
    font-weight: 500;
    height: 6rem;
    outline: 0;
    padding: 1.5rem 4rem;
    text-transform: capitalize;
    transition: 0.5s;
    width: 20%;
  }
  .domain-list-pricing {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: 0;
    margin: 3rem 0 0;
    width: 100%;
    list-style-type: none;
  }
  .domain-list-pricing li {
    display: block;
    padding-right: 3.5rem;
    font-weight: 500;
    border-right: 0.1px solid var(--site-bg-color);
  }
  .domain-list-pricing li:last-child {
    border-right: none;
  }
  @media only screen and (max-width: 1200px) {
    .search-section-content {
      padding: 4rem 6rem;
    }
  }
  @media (max-width: 991px) {
    .search-bar input {
      width: 70%;
    }
    .domain-select {
      width: 30%;
    }
    .search-bar a {
      width: 100%;
      border-radius: 0;
    }
  }
`

export default SearchDomainStylingWrapper
