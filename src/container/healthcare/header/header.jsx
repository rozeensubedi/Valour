import React from "react"
import { CiSearch } from "react-icons/ci"
import { IoIosClose, IoIosArrowDown } from "react-icons/io"
import { graphql, Link, useStaticQuery } from "gatsby"
import HeaderStyle from "./header.style"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import "./navbar.css"
import LogoImg from "../../../common/assets/images/healthcare/logo/healthcare-logo.webp"
import { socialIcons } from "../../../common/data/social-icons"

function Header() {
  const data = useStaticQuery(graphql`
    query healthcareHeader {
      allHealthcareJson {
        edges {
          node {
            healthcareNavbar {
              link
              title
            }
            healthcareSocialLinks {
              link
              name
            }
            healthcareBasicInfo {
              icon
              text
            }
          }
        }
      }
    }
  `)

  const { healthcareNavbar, healthcareSocialLinks, healthcareBasicInfo } =
    data.allHealthcareJson.edges[0].node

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
                  {healthcareBasicInfo &&
                    healthcareBasicInfo.map(({ icon, text }, index) => {
                      let Icon = socialIcons[icon];
                      return (
                        <li key={`${text}-${index}`}>
                          <span className="icons-items">
                            {<Icon/>}
                          </span>
                          <span className="title-items" aria-hidden="true">
                            {text}
                          </span>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="top-right-content">
                <ul>
                  {healthcareSocialLinks &&
                    healthcareSocialLinks.map(({ link, name }, index) => {
                      const Icon = socialIcons[name];
                      return (
                        <li key={`${name}-${index}`}>
                          <a
                            href={link}
                            aria-label={`Visit our ${name} Page`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {Icon()}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="main-header-section">
          <div className="wrapper">
            <div className="site-header-wrapper">
              <div className="header-section header-section-left">
                <div className="header-branding">
                  <Link to="/" className="brand-logo">
                    <img src={LogoImg} alt="Heathcare Logo"></img>
                  </Link>
                </div>
              </div>
              <div className="header-section header-section-middle hide-on-small">
                <ul>
                  {healthcareNavbar &&
                    healthcareNavbar.map(({ link, title }, index) => {
                      return (
                        <li key={title + index + "header-healthcare"}>
                          <Link to={link}>{title}</Link>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="header-section header-section-right">
                <button
                  onClick={openSearchBar}
                  className="navbar-search"
                  aria-label="Open Search Bar"
                >
                  <CiSearch color={"#333"} />
                </button>
                <Link to="/contact" className="button button-rounded-small hide-on-small">
                  Appointment
                </Link>
                <div className="hamburger-wrapper">
                  {/*  */}
                  <SwipeableTemporaryDrawer>
                    <ul className="drawer-list">
                      {healthcareNavbar &&
                        healthcareNavbar.map(
                          ({ title, link, dropdownList }, index) => {
                            return (
                              <li key={`healthcareNavbarContent${index}`}>
                                <a className="nav-item" href={link}>
                                  {title}
                                  {dropdownList && <IoIosArrowDown size={16} />}
                                </a>
                                {/*  */}
                                {dropdownList && (
                                  <div className="responsive-sub-menu">
                                    <ul>
                                      {dropdownList.map(
                                        (dropdownItem, index) => {
                                          return (
                                            <li
                                              key={`swipeableDropdownList${index}`}
                                            >
                                              <a href={dropdownItem.link}>
                                                {dropdownItem.title}
                                              </a>
                                            </li>
                                          )
                                        }
                                      )}
                                    </ul>
                                  </div>
                                )}
                              </li>
                            )
                          }
                        )}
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
