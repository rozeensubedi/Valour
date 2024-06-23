import React from "react"
import HeaderStyleWrapper from "./header.style"
import { MdOutlineKeyboardArrowDown } from "react-icons/md"
import SubMenu from "./sub-menu"
import NavItem from "../../../common/components/nav-item"
import ButtonWrapper from "../../../common/components/button-wrapper"
import { RxHamburgerMenu } from "react-icons/rx"
import SwipeableTemporaryDrawer from "../../../common/components/drawer.jsx"
import { data } from "../../../common/data/hosting/index.js"
import "./navbar.css"
import { Link } from "gatsby"

function Header({ navItems }) {
  const changeSubMenuSetting = div => {
    div.nextElementSibling.classList.toggle("submenu-show")
  }

  return (
    <HeaderStyleWrapper>
      <div className="site-header site-header-section">
        <div className="wrapper">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <h2 className="site-title site-title-big"><Link to="/">Hostie</Link></h2>
            </div>
            <div className="header-section header-section-middle">
              <ul className="nav-list">
                {navItems.map(
                  ({ text, link, subMenu = [], subMenuType = "" }, index) => {
                    return (
                      <NavItem
                        key={`headernavItems${index}`}
                        itemClass="nav-item"
                        linkClass=""
                        link={link}
                        itemName={text}
                        itemIcon={
                          subMenu.length > 0 && <MdOutlineKeyboardArrowDown />
                        }
                      >
                        {subMenu.length > 0 &&
                          subMenuType == "multi-layout" && (
                            <SubMenu
                              key={`headersubMenu${index}`}
                              subMenuList={subMenu}
                            />
                          )}
                        {subMenu.length > 0 && subMenuType == "simple" && (
                          <ul className="simple-sub-menu">
                            {subMenu.map(({ title, link }) => {
                              console.log(link)
                              return (
                                <li>
                                  <Link to={link}>{title}</Link>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </NavItem>
                    )
                  }
                )}
              </ul>
            </div>
            <div className="section-header section-header-right">
              <ButtonWrapper
                wrapperClass="navbar-button-wrapper"
                text="Client Area"
              />
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {data.navItems.map((item, index) => {
                    return (
                      <div key={`swipeableNavItem${index}`} className="">
                        <li
                          onClick={e => {
                            changeSubMenuSetting(e.currentTarget)
                          }}
                          className="sub-nav-item"
                        >
                          <a href={item.link}>{item.text}</a>
                          {item.subMenu && <MdOutlineKeyboardArrowDown />}
                        </li>
                        {item.subMenu && (
                          <ul className="submenu-list">
                            {item.subMenu.map((subMenuItem, index) => {
                              return (
                                <li
                                  key={`itemSubMenu${index}`}
                                >
                                  <Link
                                    to={subMenuItem.link}
                                    className="submenu-item"
                                  >
                                    <img src={subMenuItem.image} />
                                    <div className="submenu-content">
                                      <p>{subMenuItem.title}</p>
                                    </div>
                                  </Link>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </div>
                    )
                  })}
                </ul>
              </SwipeableTemporaryDrawer>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyleWrapper>
  )
}

export default Header
