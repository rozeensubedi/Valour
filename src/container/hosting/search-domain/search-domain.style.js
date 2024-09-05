import styled from "styled-components"

const SearchDomainStylingWrapper = styled.section`
  .search-section-content {
    background: linear-gradient(
      278deg,
      rgba(2, 0, 36, 1) 0%,
      var(--site-primary-color) 0%,
      var(--site-secondary-color) 46%,
      rgba(116, 117, 231, 1) 89%
    );
    border-radius: 4rem;
    color: var(--site-alt-text-color);
    padding: 15rem 20rem;
    text-align: center;
  }
  .search-section-content .site-title {
    color: var(--site-alt-text-color);
  }

  .search-bar a {
    border-radius: 3rem;
    box-shadow: unset !important;
    color: var(--site-alt-text-color);
    font-size: var(--site-font-size-small);
    font-weight: 500;
    height: 6rem;
    outline: 0;
    text-transform: capitalize;
    transition: 0.5s;
    width: 20%;
  }
  input {
    border-style: none !important;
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
      padding: 5rem;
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
  @media only screen and (max-width: 767px) {
    .domain-list-pricing{
      display: none;
    }
  }
`

export default SearchDomainStylingWrapper
