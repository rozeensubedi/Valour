import React, { useEffect, useState } from "react"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import "./navbar.css"
import { IoIosArrowDown } from "react-icons/io"

function Navbar({ navbarItems }) {
  const [navName, setNavName] = useState([])

  const navbarImage = navbarItems[0].image
  const navbarContent = navbarItems[1].navItems
  const navbarButton = navbarItems[2].navbarButton
  useEffect(() => {
    let navbarName = []
    navbarContent.forEach(name => {
      navbarName.push(name.title.toLowerCase())
    })
    setNavName(navbarName)
    return () => {}
  }, [])

  const toggleResponsiveNavbar = e => {
    if (e.currentTarget.nextElementSibling) {
      e.currentTarget.nextElementSibling.style.display == "block"
        ? (e.currentTarget.nextElementSibling.style.display = "none")
        : (e.currentTarget.nextElementSibling.style.display = "block")
    }
  }

  return (
    <div className="header-area bottom-header-area">
      <a href="#" className="navbar-brand">
        <img src={navbarImage} />
      </a>
      <div className="navbar-list-and-button">
        <ul className="navbar-list">
          {navbarContent.map((item, index) => {
            return (
              <li className="nav-item" key={item.title}>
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
                            <a href={dropdownItem.link}>{dropdownItem.title}</a>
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
        <button>{navbarButton}</button>
      </div>

      <SwipeableTemporaryDrawer>
        <ul className="drawer-list">
          {navbarContent.map(({ title, link, dropdownList }, index) => {
            return (
              <li key={`navbarContent${index}`}>
                <a
                  onClick={toggleResponsiveNavbar}
                  className="nav-item"
                  href={link}
                >
                  {title}
                  {dropdownList && <IoIosArrowDown size={16} />}
                </a>
                {/*  */}
                {dropdownList && (
                  <div className="responsive-sub-menu">
                    <ul>
                      {dropdownList.map((dropdownItem,index) => {
                        return (
                          <li key={`swipeableDropdownList${index}`}>
                            <a href={dropdownItem.link}>{dropdownItem.title}</a>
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
    </div>
  )
}

export default Navbar
