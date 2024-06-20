import styled from "styled-components"

const HeaderStyleWrapper = styled.div`
  background-color: var(--site-primary-color);
  color: #fff;
  .navbar-inner {
    align-items: center;
    justify-content: space-between;
    padding: 20px;
  }
  .nav-list {
    display: flex;
    list-style-type: none;
    justify-content: space-between;
    padding: 0;
    margin: 0;
  }
  .navbar-button-wrapper {
    text-align: right;
  }
  h2 {
    font-size: 30px;
    font-weight: 600;
    letter-spacing: 5px;
  }
  .navbar-button-wrapper button {
    height: 100%;
    transition: all 0.3s;
    text-align: center;
    background-color: transparent;
    color: #fff;
    border-color: #fff;
    padding: 14px 35px;
    border-radius: 30px;
    display: inline-flex;
    align-items: center;
    line-height: 100%;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid white;
    transition: all 0.4s ease;
    text-transform: capitalize;
  }
  .navbar-button-wrapper button:hover {
    background-color: #ffc107;
    color: #333;
    border: 1px solid transparent;
  }
  .nav-list > div > li {
    padding: 29px 10px;
    position: relative;
    transition: 0.3s;
  }
  .nav-list li > a {
    font-weight: 500;
    text-decoration: none;
    display: flex;
    align-items: center;
    color: #fff;
    font-size: 16px;
    transition: 0.3s;
    line-height: 24px;
  }
  .nav-item {
    position: relative;
  }
  .sub-menu {
    position: absolute;
    top: 75px;
    left: -165%;
    z-index: 100;
    background: #fff;
    color: #333;
    padding: 20px;
    border-radius: 10px;
    min-width: 760px;
    transition: 0.3s transform ease-in;
    z-index: 1;
    display: none;
  }
  .sub-menu-wrapper {
    padding: 10px 20px;
  }
  .sub-menu-wrapper a {
    display: flex;
    gap: 5px;
    align-items: flex-start;
    justify-content: flex-start;
  }
  .nav-item:hover.nav-item > .sub-menu {
    display: block;
  }
  .sub-menu-item {
    border: 1px solid #fff;
    margin-bottom: 20px;
    margin-right: 50px;
    text-align: left;
    transition: 0.3s all ease-in;
    line-height: 25px;
    width: 100%;
  }
  .sub-menu-item:hover {
    border: 1px solid #e6e5ff;
    border-radius: 10px;
  }
  .sub-menu-item a {
    padding-top: 10px;
    padding-bottom: 10px;
    color: #4c5671;
    background: transparent;
    border: 1px solid transparent;
    padding: 10px;
    font-weight: 500;
    font-size: 16px;
  }
  .sub-menu-item img {
    margin-right: 12px;
    padding: 10px;
    background: #f0f0ff;
    width: 46px;
    border-radius: 4px;
  }
  .sub-menu-item h3 {
    margin: 0;
    padding: 0;
  }
  .sub-menu-item p {
    color: #497696;
    margin: 0;
    padding: 0;
  }

  
    @media only screen and (max-width: 1100px) {
  .nav-list{
  display: none;
  }
    .navbar-button-wrapper{
    display: none;
    }
   
}
`

export default HeaderStyleWrapper
