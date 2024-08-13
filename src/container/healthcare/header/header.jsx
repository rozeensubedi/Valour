import React from "react"
import { FaFacebook, FaInstagram, FaPinterestP } from "react-icons/fa"
import { FaXTwitter, FaLocationDot } from "react-icons/fa6"
import { HiOutlineMail } from "react-icons/hi"
import { BsFillTelephoneFill } from "react-icons/bs"
import { CiSearch } from "react-icons/ci"
import { IoIosClose, IoIosArrowDown } from "react-icons/io"
import { Link } from "gatsby"
import HeaderStyle from "./header.style"
import { data } from "../../../common/data/healthcare/index"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import "./navbar.css"
import LogoImg from "../../../common/assets/images/healthcare/logo/healthcare-logo.webp"

function Header() {
  const { navbar } = data

  const openSearchBar = () => {
    let backdrop = document.querySelector(`.search-backdrop`)
    backdrop.classList.toggle("active")
  }

  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="top-header-section">
          <div className="wrapper">
            <div className="top-header-content">
              <div className="top-left-content">
                <ul>
                  <li>
                    <span className="icons-items">
                      <BsFillTelephoneFill />
                    </span>
                    <span className="title-items" aria-hidden="true">
                      +1 (700) 230-0035
                    </span>
                  </li>
                  <li>
                    <span className="icons-items" aria-hidden="true">
                      <HiOutlineMail />
                    </span>
                    <span className="title-items" aria-hidden="true">
                      medifix@gmail.com
                    </span>
                  </li>
                  <li>
                    <span className="icons-items">
                      <FaLocationDot />
                    </span>
                    <span className="title-items">
                      36D Street Brooklyn, New York
                    </span>
                  </li>
                </ul>
              </div>
              <div className="top-right-content">
                <ul>
                  <li>
                    <a
                      href="https://www.facebook.com"
                      aria-label="Visit our Facebook Page"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaFacebook />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.twitter.com"
                      aria-label="Visit our Twitter Page"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaXTwitter />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com"
                      aria-label="Visit our Instagram Page"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaInstagram />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.pinterest.com"
                      aria-label="Visit our Pinterest Page"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaPinterestP />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="main-header-section">
          <div className="wrapper">
            <div className="header-section-wrapper">
              <div className="header-section header-left-content">
                <div className="header-branding">
                  <Link to="/" className="brand-logo">
                    <img src={LogoImg} alt="Heathcare Logo"></img>
                  </Link>
                </div>
              </div>
              <div className="header-section header-center-content">
                <ul>
                  {navbar.map((item, index) => {
                    return (
                      <li key={item + index + "header"}>
                        <Link to={item.link}>{item.title}</Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="header-section header-right-content">
                <button
                  onClick={openSearchBar}
                  className="navbar-search"
                  aria-label="Open Search Bar"
                >
                  <CiSearch color={"#333"} />
                </button>
                <Link to="/contact" className="button">Appointment</Link>
                <div className="hamburger-wrapper">
                  {/*  */}
                  <SwipeableTemporaryDrawer>
                    <ul className="drawer-list">
                      {navbar.map(({ title, link, dropdownList }, index) => {
                        return (
                          <li key={`navbarContent${index}`}>
                            <a className="nav-item" href={link}>
                              {title}
                              {dropdownList && <IoIosArrowDown size={16} />}
                            </a>
                            {/*  */}
                            {dropdownList && (
                              <div className="responsive-sub-menu">
                                <ul>
                                  {dropdownList.map((dropdownItem, index) => {
                                    return (
                                      <li key={`swipeableDropdownList${index}`}>
                                        <a href={dropdownItem.link}>
                                          {dropdownItem.title}
                                        </a>
                                      </li>
                                    )
                                  })}
                                </ul>
                              </div>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </SwipeableTemporaryDrawer>
                  {/*  */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="search-backdrop" aria-hidden="true">
        <button onClick={openSearchBar} aria-label="close Search Bar">
          <IoIosClose size={50} />
        </button>
        <form>
          <input type="text" name="search-result" id="search-result" />
          <button
            type="submit"
            className="submit-btn"
            aria-label="search option"
          >
            <CiSearch size={50} />
          </button>
        </form>
      </div>
    </HeaderStyle>
  )
}

export default Header
