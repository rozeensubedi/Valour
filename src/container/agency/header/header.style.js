import styled from "styled-components"

export const HeaderWrapper = styled.div`
  .header-area {
    display: flex;
    flex-wrap: nowrap;
    gap: 3rem;
    align-items: center;
    justify-content: space-between;
    background-color: var(--site-bg-color);
    padding: 1.5rem 0;
    border-bottom: 0.1rem solid rgba(0, 0, 0, 0.07);
  }
  .top-header-area-section-one,
  .top-header-area-section-two {
    display: flex;
    gap: 1.5rem;
  }
  .call-for-help,
  .mail-to-us {
    display: flex;
    gap: 0.5rem;
    align-items: flex-start;
  }
    .drop-down{
  background-color: #333;
  color: #fff;
  padding: 10px 0;
  position: absolute;
  display: none;
  z-index: 100;
}
.navbar-list{
  position: relative;
}
.drop-down ul{
  display: flex;
  flex-direction: column;
  text-align: left;
width: 100%;;
}
.drop-down ul > li > a{
  display: block;
  min-width: 100px;
}
.nav-item-a{
  display: flex;
  align-items: center;
}
.drop-down li{
  min-width: 100%;
  border-bottom: 1px solid #fff;
  padding: 10px 20px;

}
.nav-item:hover .drop-down{
  display: block;
}

  .header-icon-wrapper {
    display: inline-block;
    width: 4rem;
    height: 4rem;
    background-color: var(--site-bg-color);
    border: 0.1rem solid #eee;
    border-radius: 100%;
    box-shadow: 0 0 0.2rem 0.3rem rgba(0, 0, 0, 0.05);
    line-height: 4.3rem;
    text-align: center;
    transition: all 0.5s ease;
  }
  .navbar-list-and-button {
    display: flex;
    gap: 2rem;
    align-items: baseline;
  }

  .navbar-list-and-button ul {
    display: flex;
    list-style-type: none;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 0;
    margin-left: 0;
    padding-left: 0;
    align-items: center;
  }

  .navbar-list-and-button > button {
    background-color: #dd131a;
    color: var(--site-alt-text-color);
    font-size: var(--site-font-size-normal);
    font-weight: 600;
    width: 20rem;
    padding: 1.5rem 2rem;
    text-decoration: none;
    transition: all 0.5s ease;
  }

  .navbar-list-and-button > button:hover {
    background-color: var(--site-secondary-color);
  }

  .navbar-list-and-button > ul > li {
    padding-right: 2rem;
  }

  .navbar-list-and-button > ul > li > a {
    position: relative;
    font-size: var(--site-font-size-normal);
    font-weight: 600;
    color: var(--site-text-color);
    padding: 0;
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

  @media (max-width: 991px) {
    .top-header-area {
      display: none !important;
    }
    #header-wrapper .wrapper-fluid {
      padding-left: 4rem;
      padding-right: 4rem;
    }
    .site-offcanvas {
      display: flex;
    }
    .navbar-list-and-button {
      display: none !important;
    }
  }
`
