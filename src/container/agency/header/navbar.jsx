import React from "react"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import { IoIosArrowDown } from "react-icons/io"
import { Link } from "gatsby"
import {  getImage } from "gatsby-plugin-image"



const Navbar = React.memo(({ navbarItems }) => {
  const toggleResponsiveNavbar = e => {
    const nextSibling = e.currentTarget.nextElementSibling
    if (nextSibling) {
      const isExpanded = nextSibling.style.display === "block"
      nextSibling.style.display = isExpanded ? "none" : "block"
      e.currentTarget.setAttribute("aria-expanded", !isExpanded)
    }
  }

  const navbarImage = getImage(navbarItems.image.childImageSharp.gatsbyImageData);
console.log(navbarImage.images.fallback.src);

  return (
    <nav
      className="header-area header-navigation-area"
      aria-label="Main Navigation"
    >
      <div className="wrapper">
        <div className="header-branding">
          <Link to="/" className="brand-logo" aria-label="Valour Hosting Home">
            <img src={navbarImage.images.fallback.src} alt="Site Logo"/>
          </Link>
        </div>
        <div className="navbar-list-and-button">
          <ul className="navbar-list">
            {navbarItems && navbarItems.navItems.map((item, index) => {
              return (
                <li className="nav-item" key={`item.title-${index}`}>
                  <a className="nav-item-a" href={item.link}>
                    {item.title}
                    {item.dropdownList && <IoIosArrowDown size={16} />}
                  </a>

                  {item.dropdownList && (
                    <div className="drop-down">
                      <ul>
                        {item.dropdownList.map((dropdownItem, index) => {
                          return (
                            <li key={`itemDropdownList${index}`}>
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
          <a
            className="button button-medium button-gradient button-rounded-medium"
            href=""
          >
            {navbarItems.navbarButton}
          </a>
        </div>

        <SwipeableTemporaryDrawer>
          <ul className="drawer-list">
            {navbarItems && navbarItems.navItems.map(
              ({ title, link, dropdownList }, index) => {
                return (
                  <li key={`navbarContent${index}`}>
                    <a
                      onClick={toggleResponsiveNavbar}
                      className="nav-item"
                      href={link}
                      aria-expanded="false"
                      aria-controls={`dropdown-${index}`}
                    >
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
              }
            )}
          </ul>
        </SwipeableTemporaryDrawer>
      </div>
    </nav>
  )
})

export default Navbar
