import styled from "styled-components";

const SearchBarStyle = styled.form`
 display: flex;
    flex-wrap: wrap;
    background: var(--site-bg-color);
    border-radius: 3rem;
    overflow: hidden;
    margin-bottom: 2rem;

    input {
    display: block !important;
    background: var(--site-bg-color) !important;
    border: none;
    height: 6rem;
    padding-left: 2rem !important;
    width: 60% !important;
    border-radius: 0 !important;
    color: #0e314c;
    font-size: var(--site-font-size-small) !important;
    padding: 1rem 3rem !important;
    transition: 0.5s;
    line-height: 1.5 !important;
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
`;
export default SearchBarStyle;