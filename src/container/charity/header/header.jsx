import React, { useCallback, useEffect, useRef, useState } from "react"
import HeaderStyle from "./header.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import LogoImg from "../../../common/assets/images/charity/header/logo.webp"

function Header() {
  const data = useStaticQuery(graphql`
    query charityHeader {
      allCharityJson {
        edges {
          node {
            charityNavList {
              link
              text
            }
          }
        }
      }
    }
  `)

  const { charityNavList } = data.allCharityJson.edges[0].node

  const [isSticky, setIsSticky] = useState(false)
  const stickyPostionRef = useRef(0);
  const [setValue, changeSetValue] = useState(false);

  const handleScroll = useCallback(() => {
    const header = document.querySelector(`.site-header-section`)
    const sticky = header.offsetTop
   if(setValue === false){

    stickyPostionRef.current = sticky
    changeSetValue(true);
   }
    if (window.pageYOffset > stickyPostionRef.current) {
      setIsSticky(true)
    } else {
      setIsSticky(false)
    }
  }, [stickyPostionRef, setValue])

  useEffect(() => {
    const debouncedHandleScroll = handleScroll
    window.addEventListener("scroll", debouncedHandleScroll)
    return () => {
      window.removeEventListener("scroll", debouncedHandleScroll)
    }
  }, [handleScroll])

  return (
    <HeaderStyle>
      <div className={`site-header-section ${isSticky ? "sticky" : ""}`}>
        <div className="wrapper-fluid">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Charity Home"
                >
                  <img src={LogoImg} alt="Charity Logo" loading="lazy" />
                </Link>
              </div>
            </div>
            <div className="header-section header-section-middle hide-on-small">
              <ul>
                {charityNavList &&
                  charityNavList.map(({ text, link }, index) => {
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
            <div className="header-section header-section-right">
              <Link
                to="/"
                className="button button-rounded-medium hide-on-small"
              >
                Donate now
              </Link>
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {charityNavList &&
                    charityNavList.map(({ text, link }, index) => {
                      return (
                        <li key={`${text}-${index}`}>
                          <a href={link} aria-label={text}>
                            {text}
                          </a>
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

// function debounce(func, wait) {
//   let timeout
//   return function (...args) {
//     const later = () => {
//       clearTimeout(timeout)
//       func(...args)
//     }
//     clearTimeout(timeout)
//     timeout = setTimeout(later, wait)
//   }
// }

export default React.memo(Header)
