import React from "react"
import { FaFacebook } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { FaInstagram } from "react-icons/fa"
import { FaPinterestP } from "react-icons/fa"
import { HiOutlineMail } from "react-icons/hi"
import { FaLocationDot } from "react-icons/fa6"
import { BsFillTelephoneFill } from "react-icons/bs"
import HeaderStyle from "./header.style"
import { CiSearch } from "react-icons/ci"
import { data } from "../../../common/data/healthcare/index"
import { IoIosClose } from "react-icons/io"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import "./navbar.css"
import { IoIosArrowDown } from "react-icons/io"
import { Link } from "gatsby"
import LogoImg from "../../../common/assets/images/healthcare/header/healthcare-logo.webp"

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
                    <span className="title-items">+1 (700) 230-0035</span>
                  </li>
                  <li>
                    <span className="icons-items">
                      <HiOutlineMail />
                    </span>
                    <span className="title-items">medifix@gmail.com</span>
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
                    <a href="">
                      <FaFacebook />
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <FaXTwitter />
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <FaInstagram />
                    </a>
                  </li>
                  <li>
                    <a href="">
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
                <Link to="/">
                  <img src={LogoImg} alt="Heathcare Logo Image"></img>
                </Link>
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
                <button onClick={openSearchBar} className="navbar-search">
                  <CiSearch color={"#333"} />
                </button>
                <button>Appointment</button>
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
      <div className="search-backdrop">
        <button onClick={openSearchBar}>
          <IoIosClose size={50} />
        </button>
        <form>
          <input type="text" name="search-result" id="search-result" />
          <button type="submit" className="submit-btn">
            <CiSearch size={50} />
          </button>
        </form>
      </div>
    </HeaderStyle>
  )
}

export default Header
