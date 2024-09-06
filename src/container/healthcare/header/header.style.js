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
  .header-section-middle ul {
    display: flex;
    gap: 3rem;
    align-items: center;
    list-style: none;
    margin: 0;
  }
  .header-section-middle a {
    font-size: 1.7rem;
    font-weight: 600;
  }
  .header-section-right #search {
    width: 3rem;
    height: 3rem;
    margin-right: 2rem;
  }
  .search-backdrop {
    background: rgba(0, 0, 0, 0.95);
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    min-height: 100%;
    z-index: -1;
    opacity: 0;
    visibility: visible;
    transition: all ease 0.4s;
  }
  .search-backdrop > button,
  .search-backdrop form {
    position: absolute;
  }
  .search-backdrop > button {
    top: 4rem;
    right: 4rem;
    width: 6rem;
    height: 6rem;
    border: 1px solid #333;
    font-size: 2rem;
    border-radius: 50%;
    transform: rotate(0);
    transition: all ease 0.4s;
  }
  .active {
    opacity: 1;
    z-index: 100;
  }
  .search-backdrop form {
    width: 60%;
    outline: none;
    transform: translate(-50%, -50%) scale(1);
    padding-bottom: 4rem;
    top: 50%;
    left: 50%;
    display: inline-block;
    cursor: auto;
    width: 100%;
    max-width: 70rem;
    transition: transform ease 0.4s, -webkit-transform ease 0.4s;
  }
  .search-backdrop > button > svg {
    top: 0.4rem;
    right: 0.5rem;
    position: absolute;
  }
  .search-backdrop input[type="text"] {
    font-size: 1.8rem;
    height: 7rem;
    width: 100%;
    border: 0.2rem solid #333;
    background: transparent;
    color: var(--site-alt-text-color);
    border-radius: 5rem;
    outline: none;
  }
  form button {
    transform: scale(1.1);
    position: absolute;
    top: 0px;
    background: transparent;
    border: none;
    padding: 2rem;
    font-size: 24px;
    right: 1.2rem;
    color: var(--site-alt-text-color);
    width: 7rem;
    height: 7rem;
    transition: all ease 0.4s;
  }
  .navbar-search {
    background: none;
    border: none;
    padding: 0;
  }
  @media screen and (max-width: 991px) {
    .top-right-content {
      display: none;
    }
    .top-header-content {
      justify-content: center;
    }
  }
  @media screen and (max-width: 767px) {
    .top-header-section {
      display: none;
    }
  }
`
export default HeaderStyle
