import styled from "styled-components";

export const HeaderWrapper = styled.div`
  * {
    margin: 0;
    padding: 0;
    font-family: Poppins, sans-serif;
  }

  .top-header-area {
    padding: 15px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #ffffff;
  }

  .top-header-area-section-one,
  .top-header-area-section-two {
    display: flex;
    gap: 25px;
  }

  .call-for-help,
  .mail-to-us {
    display: flex;
    align-items: flex-start;
    gap: 5px;
  }

  .header-icon-wrapper {
    background-color: #fff;
    border: 1px solid #eee;
    border-radius: 100%;
    box-shadow: 0 0 20px 3px rgba(0, 0, 0, 0.05);
    color: #555;
    display: inline-block;
    height: 40px;
    line-height: 43px;
    text-align: center;
    transition: all 0.5s ease;
    width: 40px;
  }

  nav {
    display: flex;
    background-color: white;
    padding: 15px 0;
    border-top: 0.1rem solid rgba(0, 0, 0, 0.07);
    align-items: center;
    justify-content: space-between;
  }

  .navbar-brand {
    color: black;
    font-size: 25px;
    margin-right: 1rem;
    padding-bottom: 0.312rem;
    padding-top: 0.312rem;
    text-decoration: none;
    display: flex;
    align-items: center;
  }

  .navbar-list-and-button {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .navbar-list-and-button ul {
    display: flex;
    list-style-type: none;
    gap: 10px;
    align-items: center;
  }

  .navbar-list-and-button > button {
    background-color: #dd131a;
    color: white;
    font-size: 16px;
    font-weight: 600;
    padding: 15px 30px;
    text-decoration: none;
    transition: all 0.5s ease;
  }

  .navbar-list-and-button > button:hover {
    background-color: #181c27;
  }

  .navbar-list-and-button > ul > li {
    padding-right: 20px;
  }

  .navbar-list-and-button > ul > li > a {
    color: #19191b;
    font-size: 15px;
    font-weight: 600;
    padding: 0;
    position: relative;
  }

  .navbar-list-and-button .nav-item:hover {
    color: #dd131a !important;
  }

  nav img {
    width: 100%;
    vertical-alignment: middle;
  }

  #header-wrapper .wrapper-fluid {
    padding-left: 7rem;
    padding-right: 7rem;
  }

  .hamburger-menu {
    display: none;
    border: 2px solid black;
    border-radius: 10px;
    justify-content: center;
    align-items: center;
    padding: 8px;
    cursor: pointer;
  }

  .drawer-wrapper {
    background-color: #111;
    height: 100%;
    position: relative;
  }

  .drawer-wrapper button {
    position: absolute;
    right: 0;
    background: none;
    border: none;
    font-size: 30px;
    cursor: pointer;
  }

  .drawer-wrapper button:hover {
    color: rgba(255, 255, 255, 0.1);
  }

 #navbar .drawer-list {
    padding-top: 30px;
    list-style-type: none;
    width: 100%;
    margin: 0;
    background-color: #111;
    color: #fff;
    display: block;
  }

  .drawer-list li {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    width: 100%;
    padding: 10px 50px;
    display: block;
  }

  .drawer-list li > a {
    color: #ff6809;
    position: relative;
    display: block;
    line-height: 24px;
    padding: 10px 20px;
    font-size: 16px;
    font-weight: 400;
    text-transform: capitalize;
  }

  @media (max-width: 991px) {
    .top-header-area {
      display: none !important;
    }
    .hamburger-menu {
      display: flex;
    }
    .navbar-list-and-button {
      display: none !important;
    }
  }
`;
