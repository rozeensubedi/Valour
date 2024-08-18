import React, { useEffect, useState } from "react"
import HeaderStyle from "./header.style"
import { Link } from "gatsby"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"

function Header({ navList }) {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      console.log("offset" + window.pageYOffset)

      if (window.pageYOffset > sticky) {
        setIsSticky(true)
      } else {
        setIsSticky(false)
      }
    }
    const header = document.querySelector(`.site-header-section`)
    const sticky = header.offsetTop
    console.log("sticky" + sticky)

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <HeaderStyle>
      <div className={`site-header-section ${isSticky ? "sticky" : ""}`}>
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <h2 className="site-title site-title-big">Charity</h2>
            </div>
            <div className="section-header header-center-section">
              <ul>
                {navList &&
                  navList.map(({ text, link }, index) => {
                    return (
                      <li key={`${text}-${index}`}>
                        <Link to={link}>{text}</Link>
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="section-header header-right-section">
              <a className="site-button" href="">
                Donate now
              </a>
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {navList &&
                    navList.map(({ text, link }, index) => {
                      return (
                        <li>
                          <a href={link}>{text}</a>
                        </li>
                      )
                    })}
                </ul>
              </SwipeableTemporaryDrawer>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header
