import React, { useCallback, useEffect, useState } from "react"
import HeaderStyle from "./header.style"
import { Link } from "gatsby"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"

function Header({ navList }) {
  const [isSticky, setIsSticky] = useState(false)

  const handleScroll = useCallback(() => {
    const header = document.querySelector(`.site-header-section`)

    const sticky = header.offsetTop

    if (window.pageYOffset > sticky) {
      setIsSticky(true)
    } else {
      setIsSticky(false)
    }
  }, [])

  useEffect(() => {
    const debouncedHandleScroll = debounce(handleScroll)
    window.addEventListener("scroll", debouncedHandleScroll)
    return () => {
      window.removeEventListener("scroll", debouncedHandleScroll)
    }
  }, [handleScroll])

  return (
    <HeaderStyle>
      <div className={`site-header-section ${isSticky ? "sticky" : ""}`}>
        <div className="wrapper-fluid">
          <div className="section-header-wrapper">
            <div className="section-header header-left-section">
              <h2 className="site-title site-title-big">
                <Link to="/" aria-label="Homepage">
                  Charity
                </Link>
              </h2>
            </div>
            <div className="section-header header-center-section">
              <ul>
                {navList &&
                  navList.map(({ text, link }, index) => {
                    return (
                      <li key={`${text}-${index}`}>
                        <Link to={link} aria-label={text}>
                          {text}
                        </Link>{" "}
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="section-header header-right-section">
            <a className="site-button" href="" aria-label="Donate now">
            Donate now
              </a>
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {navList &&
                    navList.map(({ text, link }, index) => {
                      return (
                        <li key={`${text}-${index}`}>
                        <a href={link} aria-label={text}>
                        {text}</a>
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

function debounce(func, wait) {
  let timeout;
  return function (...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export default React.memo(Header);

