import React, { useEffect, useState } from "react"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import "./navbar.css"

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
  }, [])
  return (
    <div className="header-area bottom-header-area">
      <a href="#" className="navbar-brand">
        <img src={navbarImage} />
      </a>
      <div className="navbar-list-and-button">
        <ul>
            {navbarContent.map((item, index) => {
              return (
                <li key={item.title}>
                  <a className="nav-item" href={item.link}>
                    {item.title}
                  </a>
                </li>
              )
            })}
        </ul>
        <button>{navbarButton}</button>
      </div>

      <SwipeableTemporaryDrawer>
        <ul className="drawer-list">
          {navbarContent.map(({title, link}, index) => {
            return (
              <li key={title}>
                <a className="nav-item" href={link}>
                  {title}
                </a>
              </li>
            )
          })}
        </ul>
      </SwipeableTemporaryDrawer>
    </div>
  )
}

export default Navbar
